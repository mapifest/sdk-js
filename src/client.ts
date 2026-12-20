import { MediaKind } from './api-enums.js'
import { type BaseUrl, newUrl, baseUrl as normaliseBase, type UrlLike } from './base-url.js'
import { mediaUrl } from './media-url.js'
import type { MapifestMessage } from '../dist/shared.js'
import { sleep } from './sleep.js'

import type {
  ApiFailure,
  ApiResponse,
  AudioUploadMeta,
  AudioUploadOptions,
  AudioUploadResponse,
  BuildQuotaResponse,
  CompletedUpload,
  DefaultMapplicationResponse,
  DeleteMapplicationResponse,
  ExportMapplicationResponse,
  FlatValidationErrors,
  GenerateSpeechBody,
  GenerateSpeechResponse,
  ImageUploadOptions,
  ImageUploadResponse,
  ListMapplicationsResponse,
  LoginResponse,
  MapplicationResponse,
  NewMapplicationIdResponse,
  OpenForEditingResponse,
  PresignedUploadResponse,
  PresignOptions,
  PublishMapplicationResponse,
  StorageStatsResponse,
  UnpublishMapplicationResponse,
  UploadedMedia,
  UploadMediaOptions,
  UploadStatus,
  UploadStatusResponse,
  UserProfileResponse,
  ValidateMapplicationResponse,
} from './types.js'

/**
 * A `fetch` of your own, for the client to call the API with: one that goes through a proxy or an agent, or a stub
 * for your tests.
 */
export type FetchLike = (input: UrlLike, init?: RequestInit) => Promise<Response>

export type MapifestApiOptions = {
  /**
   * The API's address, with its version: `https://api.mapifest.com/v0`, with or without a trailing slash.
   *
   * It must be an absolute http or https address: `createMapifestApi` throws a `TypeError` naming this option when
   * it isn't, such as for a path on its own (`/api/v0`). The client doesn't check the version, so an address without
   * `/v0` sends every call to the wrong place.
   */
  baseUrl: UrlLike
  /**
   * A session to start with, such as one you stored from an earlier run (see `getToken`). Not your API token, which
   * the API refuses here: a session is what {@link MapifestApi.exchangeApiToken} answers. Left out, the client has
   * no session until `exchangeApiToken` gets one.
   */
  token?: string
  /** An id of your own for the calls this client makes, sent with each as its `x-request-id` header. */
  requestId?: string
  fetch?: FetchLike
}

type ApiRequestInit = Omit<RequestInit, 'body'> & { body?: RequestInit['body'] | Record<string, unknown> }

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype

const isFlatValidationErrors = (value: unknown): value is FlatValidationErrors =>
  isPlainObject(value) &&
  Object.values(value).every((messages) => Array.isArray(messages) && messages.every((m) => typeof m === 'string'))

const POLL_DEADLINE_MS = 960_000
const pollInterval = (elapsedMs: number): number => (elapsedMs < 15_000 ? 1_000 : elapsedMs < 60_000 ? 2_000 : 5_000)

const MAX_CONSECUTIVE_POLL_FAILURES = 5

const aborted = <T>(): ApiResponse<T> => ({
  ok: false,
  status: 0,
  statusText: 'Aborted',
  url: '',
  error: 'Upload cancelled',
})

const failed = <T>(error: string, statusText = 'Upload failed'): ApiResponse<T> => ({
  ok: false,
  status: 0,
  statusText,
  url: '',
  error,
})

const describeBase = (baseUrl: unknown) => {
  try {
    return JSON.stringify(String(baseUrl))
  } catch {
    return `a ${typeof baseUrl} whose toString() threw`
  }
}

const refuseBase = (baseUrl: unknown, why: string, cause?: unknown): TypeError => {
  const error: TypeError & { cause?: unknown } = new TypeError(
    `@mapifest/sdk: \`baseUrl\` ${why} — received ${describeBase(baseUrl)}. It must be an ABSOLUTE ` +
      'http(s) url including the version segment, e.g. "https://api.mapifest.com/v0/".'
  )
  if (cause !== undefined) error.cause = cause
  return error
}

const resolveBase = (baseUrl: MapifestApiOptions['baseUrl']) => {
  let base: BaseUrl
  try {
    base = normaliseBase(baseUrl)
  } catch (cause) {
    let parses = true
    try {
      new URL(baseUrl)
    } catch {
      parses = false
    }
    throw refuseBase(
      baseUrl,
      parses
        ? 'has an opaque path, so a request path cannot be composed onto it'
        : 'could not be parsed as a url; a path on its own has no origin to resolve against, so ' +
            'in a browser compose one from location.origin',
      cause
    )
  }
  const { protocol } = new URL(base)
  if (protocol !== 'http:' && protocol !== 'https:') {
    throw refuseBase(baseUrl, `is ${protocol} — this client speaks http and https`)
  }
  return base
}

/**
 * The web servers an export can set itself up for, which `exportMapplication` takes as `webServerConfig`: `apache`
 * puts an `.htaccess` at the top of the export, and `netlify` and `cloudflare` (Cloudflare Pages) a `_headers` file.
 * Any other name is refused with 400. Whether you name one or not, the export's `server-config/` folder holds the
 * settings for every web server it knows, nginx and Caddy among them, for you to put in place yourself.
 */
export enum InstallableServerConfig {
  APACHE = 'apache',
  CLOUDFLARE = 'cloudflare',
  NETLIFY = 'netlify',
}

/**
 * The two kinds of build a mapplication can have running, a publish and an export: what {@link buildInProgressOf}
 * answers.
 */
export enum BuildKind {
  PUBLISH = 'publish',
  EXPORT = 'export',
}

/**
 * Which build of the mapplication was already running, when that's why a publish or an export was refused with 409.
 * `undefined` for any other failure, the other 409s included (an address another app holds, or the limit on published
 * apps), so it tells you this 409 is one a person can choose to go past with `force: true`.
 */
export const buildInProgressOf = ({ body }: ApiFailure) => {
  const named = isPlainObject(body) ? body.buildInProgress : undefined
  return Object.values<unknown>(BuildKind).includes(named) ? (named as BuildKind) : undefined
}

/**
 * The two kinds of file you can upload for a mapplication's `media`, or a place's: an image or a recording. There's
 * no video upload: the API refuses one, though a video already in a document still plays.
 */
export enum MediaUploadKind {
  IMAGE = 'image',
  AUDIO = 'audio',
}

/**
 * How far {@link MapifestApi.uploadMedia} has got, for a progress indicator: `uploading` while the file is sent, then
 * `processing` while it's converted. A long recording spends nearly all its time processing, and an image hardly any,
 * so one spinner for the whole call hides what you're waiting for.
 */
export enum MediaUploadPhase {
  UPLOADING = 'uploading',
  PROCESSING = 'processing',
}

export type Route = { path: string } | { refusal: string }

const UNSENDABLE_SEGMENTS = new Set(['', '.', '..'])

const encodeSegment = (segment: string) => {
  if (UNSENDABLE_SEGMENTS.has(segment)) return undefined
  try {
    return encodeURIComponent(segment)
  } catch {
    return undefined
  }
}

export const route = (literals: TemplateStringsArray, ...segments: string[]): Route => {
  const encoded: string[] = []
  for (const segment of segments) {
    const one = encodeSegment(segment)
    if (one === undefined) {
      return {
        refusal:
          `@mapifest/sdk: ${JSON.stringify(segment)} cannot be an id or a file name in a request's path, so ` +
          'nothing was sent. "", "." and ".." would send the request to another route, and a string that is ' +
          'not well-formed cannot be encoded.',
      }
    }
    encoded.push(one)
  }
  return { path: String.raw(literals, ...encoded) }
}

const refusedAt = <T>({ refusal }: { refusal: string }) => failed<T>(refusal, 'Invalid path segment')

const urlUnder = (base: BaseUrl, path: string) => {
  if (path.startsWith('/')) return undefined
  try {
    const url = newUrl(path, base)
    return url.href.startsWith(base) ? url : undefined
  } catch {
    return undefined
  }
}

const refusedPath = <T>(path: string, base: BaseUrl) =>
  failed<T>(
    `@mapifest/sdk: request() takes a path relative to baseUrl (${base}) that stays under it, such as ` +
      `"mapplication", and ${JSON.stringify(path)} is not one, so nothing was sent: a leading slash, an ` +
      'address elsewhere and ".." that climbs out of baseUrl are refused.',
    'Invalid path'
  )

export const sendVia =
  (request: <T>(path: string, init: ApiRequestInit) => Promise<ApiResponse<T>>) =>
  async <T>(target: Route, init: ApiRequestInit, query?: URLSearchParams): Promise<ApiResponse<T>> => {
    if ('refusal' in target) return refusedAt<T>(target)
    const search = query?.toString()
    return request<T>(search ? `${target.path}?${search}` : target.path, init)
  }

const uploadStatusRoute = (mapplicationId: string, uploadId: string) =>
  route`media/${mapplicationId}/status/${uploadId}`

type UploadSteps = Pick<UploadMediaOptions, 'onPhase' | 'signal'>

export const sendFileVia =
  (put: (presignedUrl: string, file: Blob, signal?: AbortSignal) => Promise<boolean>) =>
  async (
    presign: () => Promise<ApiResponse<PresignedUploadResponse>>,
    file: Blob,
    { onPhase, signal }: UploadSteps
  ): Promise<ApiResponse<{ uploadId: string }>> => {
    if (signal?.aborted) return aborted()

    const presigned = await presign()
    if (!presigned.ok) return presigned
    if (signal?.aborted) return aborted()

    onPhase?.(MediaUploadPhase.UPLOADING)
    if (!(await put(presigned.data.presignedUrl, file, signal))) {
      return signal?.aborted ? aborted() : failed('Failed to upload file')
    }
    if (signal?.aborted) return aborted()

    return { ...presigned, data: { uploadId: presigned.data.uploadId } }
  }

export const awaitUploadVia = (request: <T>(path: string, init: ApiRequestInit) => Promise<ApiResponse<T>>) => {
  const send = sendVia(request)
  return async <Meta>(
    mapplicationId: string,
    uploadId: string,
    { onPhase, signal }: UploadSteps
  ): Promise<ApiResponse<CompletedUpload<Meta>>> => {
    if (signal?.aborted) return aborted()
    const statusRoute = uploadStatusRoute(mapplicationId, uploadId)
    if ('refusal' in statusRoute) return refusedAt(statusRoute)

    onPhase?.(MediaUploadPhase.PROCESSING)
    const startedAt = Date.now()
    let consecutiveFailures = 0
    for (;;) {
      if (signal?.aborted) return aborted()
      const status = await send<UploadStatus<Meta>>(statusRoute, { method: 'GET' })
      if (signal?.aborted) return aborted()
      if (!status.ok) {
        consecutiveFailures += 1
        if (consecutiveFailures >= MAX_CONSECUTIVE_POLL_FAILURES) return status
        await sleep(pollInterval(Date.now() - startedAt), signal)
        continue
      }
      consecutiveFailures = 0

      const { data } = status
      if (data.status === 'error') return failed(data.message)
      if (data.status === 'complete') return { ...status, data }

      const elapsed = Date.now() - startedAt
      if (elapsed > POLL_DEADLINE_MS) return failed('Processing timed out')
      await sleep(pollInterval(elapsed), signal)
    }
  }
}

export type Answers = {
  getProfile: UserProfileResponse
  exchangeApiToken: LoginResponse
  getMapplication: MapplicationResponse
  openForEditing: OpenForEditingResponse
  saveMapplication: MapplicationResponse
  cloneMapplication: MapplicationResponse
  validateMapplication: ValidateMapplicationResponse
  getDefaultMapplication: DefaultMapplicationResponse
  getUploadStatus: UploadStatusResponse
}

type AnswersLike = Record<keyof Answers, unknown> & Pick<Answers, 'exchangeApiToken'>

export const createClient = <A extends AnswersLike = Answers>(options: MapifestApiOptions) => {
  const base = resolveBase(options.baseUrl)
  const doFetch = options.fetch ?? ((input, init) => fetch(input, init))
  let token = options.token

  const sentWith = (init: ApiRequestInit): RequestInit => {
    const serialize = isPlainObject(init.body)
    const body = serialize ? JSON.stringify(init.body) : (init.body as RequestInit['body'])

    const headers = new Headers(init.headers)
    if (serialize && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
    if (token) {
      try {
        headers.set('Authorization', `Bearer ${token}`)
      } catch {
        throw new TypeError('The session holds a character no request can carry')
      }
    }
    if (options.requestId) headers.set('x-request-id', options.requestId)

    return {
      ...init,
      body,
      ...(!token ? { credentials: 'include' } : undefined),
      headers,
    }
  }

  const request = async <T>(path: string, init: ApiRequestInit): Promise<ApiResponse<T>> => {
    const url = urlUnder(base, path)
    if (!url) return refusedPath<T>(path, base)

    let response: Response
    try {
      response = await doFetch(url, sentWith(init))
    } catch (e) {
      return failed(e instanceof Error ? e.message : String(e), 'Network error')
    }

    const { ok, status, statusText, url: responseUrl } = response

    if (!ok) {
      let body: unknown
      try {
        body = await response.json()
      } catch {
        return { ok, status, statusText, url: responseUrl, error: `Request failed with status ${status}` }
      }
      const parsed = isPlainObject(body) ? body : undefined
      const error = typeof parsed?.error === 'string' ? parsed.error : undefined
      const validationErrors = isFlatValidationErrors(parsed?.validationErrors) ? parsed.validationErrors : undefined
      return {
        ok,
        status,
        statusText,
        url: responseUrl,
        error: error ?? `Request failed with status ${status}`,
        ...(validationErrors ? { validationErrors } : {}),
        body,
      }
    }

    if (status === 204) return { ok, status, statusText, url: responseUrl, data: undefined as T }

    try {
      return { ok, status, statusText, url: responseUrl, data: (await response.json()) as T }
    } catch (e) {
      return {
        ok: false,
        status,
        statusText,
        url: responseUrl,
        error: `Expected JSON from ${responseUrl}: ${e instanceof Error ? e.message : String(e)}`,
      }
    }
  }

  const send = sendVia(request)

  const exchangeApiToken = async (apiToken: string) => {
    const result = await request<A['exchangeApiToken']>('auth/exchange', {
      method: 'POST',
      body: { token: apiToken },
    })
    if (result.ok && result.data?.token) token = result.data.token
    return result
  }

  const sendUpload = <T>(target: Route, file: Blob, searchParams: URLSearchParams) =>
    send<T>(
      target,
      { method: 'POST', headers: { 'Content-Type': file.type || 'application/octet-stream' }, body: file },
      searchParams
    )

  const uploadImage = async (
    mapplicationId: string,
    file: Blob,
    imageOptions: ImageUploadOptions = {},
    fileName?: string
  ): Promise<ApiResponse<ImageUploadResponse>> => {
    const searchParams = new URLSearchParams()
    if (imageOptions.resizeWidth) searchParams.set('resizeWidth', imageOptions.resizeWidth.toString())
    if (imageOptions.resizeHeight) searchParams.set('resizeHeight', imageOptions.resizeHeight.toString())
    if (imageOptions.noConvert) searchParams.set('noConvert', 'true')

    const target = fileName
      ? route`mapplication-draft/${mapplicationId}/upload/image/${fileName}`
      : route`mapplication-draft/${mapplicationId}/upload/image`
    return sendUpload<ImageUploadResponse>(target, file, searchParams)
  }

  const uploadAudio = async (
    mapplicationId: string,
    file: Blob,
    audioOptions: AudioUploadOptions = {},
    fileName?: string
  ): Promise<ApiResponse<AudioUploadResponse>> => {
    const searchParams = new URLSearchParams()
    if (audioOptions.bitrate) searchParams.set('bitrate', audioOptions.bitrate.toString())
    if (audioOptions.noConvert) searchParams.set('noConvert', 'true')

    const target = fileName
      ? route`mapplication-draft/${mapplicationId}/upload/audio/${fileName}`
      : route`mapplication-draft/${mapplicationId}/upload/audio`
    return sendUpload<AudioUploadResponse>(target, file, searchParams)
  }

  const uploadAppIcon = async (mapplicationId: string, file: Blob): Promise<ApiResponse<string>> => {
    const result = await uploadImage(mapplicationId, file, { resizeWidth: 512, resizeHeight: 512 })
    if (!result.ok) return result
    return { ...result, data: mediaUrl(result.data) ?? '' }
  }

  const getAudioPresignedUrl = async (
    mapplicationId: string,
    audioOptions: AudioUploadOptions & PresignOptions,
    fileName?: string
  ): Promise<ApiResponse<PresignedUploadResponse>> => {
    const searchParams = new URLSearchParams({ size: audioOptions.size.toString() })
    if (audioOptions.bitrate) searchParams.set('bitrate', audioOptions.bitrate.toString())
    if (audioOptions.noConvert) searchParams.set('noConvert', 'true')

    const target = fileName ? route`media/${mapplicationId}/audio/${fileName}` : route`media/${mapplicationId}/audio`
    return send<PresignedUploadResponse>(target, { method: 'POST' }, searchParams)
  }

  const getImagePresignedUrl = async (
    mapplicationId: string,
    imageOptions: Pick<UploadMediaOptions, 'resizeWidth' | 'resizeHeight' | 'noConvert' | 'fileName'> & PresignOptions
  ): Promise<ApiResponse<PresignedUploadResponse>> => {
    const searchParams = new URLSearchParams({ size: imageOptions.size.toString() })
    if (imageOptions.resizeWidth) searchParams.set('resizeWidth', imageOptions.resizeWidth.toString())
    if (imageOptions.resizeHeight) searchParams.set('resizeHeight', imageOptions.resizeHeight.toString())
    if (imageOptions.noConvert) searchParams.set('noConvert', 'true')

    const { fileName } = imageOptions
    const target = fileName ? route`media/${mapplicationId}/image/${fileName}` : route`media/${mapplicationId}/image`
    return send<PresignedUploadResponse>(target, { method: 'POST' }, searchParams)
  }

  const uploadToPresignedUrl = async (presignedUrl: string, file: Blob, signal?: AbortSignal) => {
    try {
      const response = await doFetch(presignedUrl, {
        method: 'PUT',
        body: file,
        headers: { 'Content-Type': file.type || 'application/octet-stream' },
        ...(signal ? { signal } : {}),
      })
      return response.ok
    } catch {
      return false
    }
  }

  const getUploadStatus = (mapplicationId: string, uploadId: string) =>
    send<A['getUploadStatus']>(uploadStatusRoute(mapplicationId, uploadId), { method: 'GET' })

  const sendFile = sendFileVia(uploadToPresignedUrl)
  const awaitUpload = awaitUploadVia(request)

  const startMediaUpload = async (
    mapplicationId: string,
    kind: MediaUploadKind,
    file: Blob,
    uploadOptions: UploadMediaOptions = {}
  ): Promise<ApiResponse<{ uploadId: string }>> => {
    const { fileName, resizeWidth, resizeHeight, bitrate, noConvert } = uploadOptions
    const { size } = file
    const presign = () =>
      kind === MediaUploadKind.IMAGE
        ? getImagePresignedUrl(mapplicationId, { size, resizeWidth, resizeHeight, noConvert, fileName })
        : getAudioPresignedUrl(mapplicationId, { size, bitrate, noConvert }, fileName)
    return sendFile(presign, file, uploadOptions)
  }

  const awaitMediaUpload = async (
    mapplicationId: string,
    kind: MediaUploadKind,
    uploadId: string,
    waitOptions: Pick<UploadMediaOptions, 'onPhase' | 'signal'> = {}
  ): Promise<ApiResponse<UploadedMedia>> => {
    const completed = await awaitUpload<AudioUploadMeta>(mapplicationId, uploadId, waitOptions)
    if (!completed.ok) return completed

    const { sources, sourceHash, placeholder, meta } = completed.data
    const common = { sources, ...(sourceHash ? { sourceHash } : {}) }
    if (kind === MediaUploadKind.IMAGE) {
      return { ...completed, data: { ...common, kind: MediaKind.IMAGE, ...(placeholder ? { placeholder } : {}) } }
    }
    const recording = {
      ...meta,
      ...(meta?.bitrate != null && { bitrate: Math.round(meta.bitrate) }),
      ...(meta?.sampleRate != null && { sampleRate: Math.round(meta.sampleRate) }),
    }
    return { ...completed, data: { ...common, ...recording, kind: MediaKind.AUDIO } }
  }

  const uploadMedia = async (
    mapplicationId: string,
    kind: MediaUploadKind,
    file: Blob,
    uploadOptions: UploadMediaOptions = {}
  ): Promise<ApiResponse<UploadedMedia>> => {
    const started = await startMediaUpload(mapplicationId, kind, file, uploadOptions)
    if (!started.ok) return started
    return awaitMediaUpload(mapplicationId, kind, started.data.uploadId, uploadOptions)
  }

  const generateSpeech = (
    mapplicationId: string,
    body: GenerateSpeechBody,
    { signal }: { signal?: AbortSignal } = {}
  ): Promise<ApiResponse<GenerateSpeechResponse>> =>
    send<GenerateSpeechResponse>(route`media/${mapplicationId}/speech`, {
      method: 'POST',
      body,
      ...(signal ? { signal } : {}),
    })

  return {
    /**
     * Call an operation of the API that has no method here. `path` is relative to `baseUrl`, such as
     * `'mapplication'`, and goes as written, so encode any value you put in it yourself. A plain object as `body` is
     * sent as JSON; give any other body its own `Content-Type`. `T` is what you expect `data` to be, which nothing
     * checks.
     *
     * A path that would leave `baseUrl`, with a leading slash, another address or `..` that climbs out of it, isn't
     * sent: it answers a failure with `status: 0`.
     */
    request,

    /**
     * The account the session belongs to, as `user`, with the API token's `scopes` on a session from one. It answers
     * 401 when there's no session or it has expired, so it also tells you whether a session you stored still works.
     */
    getProfile: () => request<A['getProfile']>('auth/me', { method: 'GET' }),
    /**
     * Trade your API token for a session, which the client keeps and sends with every call from then on, and which
     * the answer holds as `token`, for you to store. The API token itself goes nowhere else. A session lasts an hour
     * and carries the token's scopes: when the API answers 401, exchange again. An exchange that fails leaves the
     * client's session as it was.
     *
     * A token that is malformed, unknown, revoked or expired answers 401, and one whose account's plan doesn't include
     * API tokens 403. After 50 failed exchanges from one address within an hour, every exchange from it answers 429
     * until the next hour begins.
     */
    exchangeApiToken,
    /** The session in use, if any: store it to go on with the same session in a later run. */
    getToken: () => token,
    /** Use a session you have from elsewhere, such as one you stored, or `undefined` to drop the session. */
    setToken: (next: string | undefined) => {
      token = next
    },

    /**
     * A summary of each mapplication you own, with its state, such as whether it's published and whether a publish or
     * an export is running: see {@link MapplicationSummaryResponse}. {@link getMapplication} answers the whole
     * document.
     */
    listMapplications: () => request<ListMapplicationsResponse>('mapplication', { method: 'GET' }),
    /**
     * Every app others have shared with you: all those of an account that has added you as a co-admin, and each app that
     * has added you itself, summarised as {@link listMapplications} summarises your own. You may work on each as its
     * owner does, but for changing who its co-admins are. An app that names you in its `adminIds` alone isn't listed.
     */
    listSharedMapplications: () =>
      request<ListMapplicationsResponse>('mapifest-user/shared-mapplications', { method: 'GET' }),
    /**
     * A mapplication you own or are a co-admin of: its whole document as `mapplication`, and its state beside it, such
     * as `published`, `publishInProgress` and `exportInProgress`. Read it while a publish or an export runs, to see
     * when it ends.
     */
    getMapplication: (id: string) => send<A['getMapplication']>(route`mapplication/${id}`, { method: 'GET' }),
    /**
     * Delete the mapplication and everything it has, for good. A published one is refused with 400, so unpublish it
     * first, and one being published with 409. When anything can't be deleted, the answer is 500 and the mapplication
     * is kept, for you to delete again.
     */
    deleteMapplication: (id: string) =>
      send<DeleteMapplicationResponse>(route`mapplication/${id}`, { method: 'DELETE' }),
    /**
     * Publish the mapplication as it was last saved, at its address on mapifest.app. It answers 202 at once, and the
     * build goes on: read {@link getMapplication} until `publishInProgress` is `false`, and `publishError` says why a
     * build failed.
     *
     * While a build of the mapplication is running, a publish answers 409, and {@link buildInProgressOf} says which.
     * `force: true` publishes all the same: use it when a person has been told a build is running and chose to go on,
     * or when `publishInProgress` stays `true` after its build is gone. It doesn't stop the running build, and two
     * builds at once can leave the live app a mix of both until the next publish. A forced publish can still be
     * refused for another reason, such as a 429 once the day's publishes are used up, and the flag comes down even
     * then.
     */
    publishMapplication: (id: string, { force }: { force?: boolean } = {}) =>
      send<PublishMapplicationResponse>(
        route`mapplication/${id}/publish`,
        { method: 'POST' },
        force ? new URLSearchParams({ force: 'true' }) : undefined
      ),
    /**
     * Take the published mapplication offline: its site is deleted, its address is free at once for anyone to publish
     * at, and its visitor statistics are deleted. The mapplication itself is kept, and publishing it again brings it
     * back. One that isn't published is refused with 400.
     */
    unpublishMapplication: (id: string) =>
      send<UnpublishMapplicationResponse>(route`mapplication/${id}/unpublish`, { method: 'POST' }),
    /**
     * Build the mapplication, as it was last saved, for you to host at its `exportBaseUrl`, which must be set first.
     * It answers 202 at once, and the build goes on: read {@link getMapplication} until `exportInProgress` is `false`,
     * and download the export from `lastExport.url`, which works for a day. An export that fails leaves `lastExport` as
     * it was. An export counts as one of the day's publishes.
     *
     * `webServerConfig` names the web servers to set the export up for: see {@link InstallableServerConfig}. `force`
     * is as {@link publishMapplication}'s, except that a `webServerConfig` that's refused is answered first, leaving
     * every flag as it was.
     */
    exportMapplication: (
      id: string,
      { force, webServerConfig }: { force?: boolean; webServerConfig?: string[] } = {}
    ) => {
      const searchParams = new URLSearchParams()
      if (webServerConfig?.length) searchParams.set('web-server-config', webServerConfig.join(','))
      if (force) searchParams.set('force', 'true')
      return send<ExportMapplicationResponse>(route`mapplication/${id}/export`, { method: 'POST' }, searchParams)
    },
    /**
     * How much storage the mapplication takes, in bytes: as saved, its document and media, and as published. See
     * {@link StorageStatsResponse}.
     */
    getStorageStats: (id: string) =>
      send<StorageStatsResponse>(route`mapplication/${id}/storage-stats`, { method: 'GET' }),
    /**
     * Today's publishes of your own mapplications, an export counting as one: how many your plan gives, how many are
     * left, and when the count starts again. See {@link BuildQuotaResponse}. Publishing a mapplication of someone
     * else's spends its owner's, which this doesn't show.
     */
    getBuildQuota: () => request<BuildQuotaResponse>('mapifest-user/build-quota', { method: 'GET' }),
    /**
     * Make a new mapplication of yours from mapplication `id`, with its own copy of every file the original uses, so
     * the copy keeps working whatever becomes of the original. The copy is never published. `name` is the copy's
     * name; left out, it's the original's with ` (Clone)` after it.
     *
     * One of yours, or one whose `adminIds` include you, is copied as last saved, with its settings and its `adminIds`.
     * One whose owner made you a co-admin, of that mapplication or of all of theirs ({@link listSharedMapplications}),
     * is copied as last saved too, but starts as a new app would: no co-admins but you, no export address, not listed,
     * statistics off. Anyone else's must be listed and published, and is copied as published, starting as a new app
     * would too. No copy keeps the co-admins added on the original's Info tab in admin.
     *
     * A copy counts against your plan's daily limits: 429 once today's are used up, and 403 when your plan can't take
     * this copy at all, with more places or routes than it allows in an app or more files than it takes in a day. It's
     * all or nothing: a 503 means nothing was made, and what it counted is given back unless it ran out of time. A 422
     * means the original can't be copied, because it no longer passes validation or is larger than a copy may be.
     */
    cloneMapplication: (id: string, options: { name?: string } = {}) =>
      send<A['cloneMapplication']>(route`mapplication/${id}/clone`, {
        method: 'POST',
        body: options.name === undefined ? {} : { name: options.name },
      }),

    /**
     * Open a mapplication for editing: the answer is its document, with `updated`, which your save sends back as
     * `expectedUpdated`. Opening holds nothing, so anyone with access may have it open at once. A document stored at
     * an older schema version comes back migrated and not yet saved, or as stored if it can't be migrated, and
     * `migration` says which and why: see {@link OpenForEditingResponse}.
     */
    openForEditing: (id: string) => send<A['openForEditing']>(route`mapplication-draft/${id}`, { method: 'POST' }),
    /**
     * The document a new mapplication starts from, with the defaults filled in. To create one from it, give it the id
     * {@link newMapplicationId} answers, a `name`, a `title` and, where it has none, a `timezone`: see
     * {@link DefaultMapplicationResponse}.
     */
    getDefaultMapplication: () =>
      request<A['getDefaultMapplication']>('mapplication-draft/validate', { method: 'GET' }),
    /**
     * The id to create a new mapplication with: see {@link saveMapplication}. It's issued to you alone, and good for
     * at least a day.
     */
    newMapplicationId: () => request<NewMapplicationIdResponse>('mapplication-draft/new', { method: 'POST' }),
    /**
     * Check a document against the rules a save holds it to, and store nothing. A valid one answers the document
     * with its defaults filled in, and one that isn't is refused with 400 and `validationErrors`, what's wrong by
     * field. A save also checks what this doesn't: the id, and the limits of the owner's plan.
     *
     * With `flat: false` the errors come nested in the shape of the document instead, which
     * `ApiFailure.validationErrors` doesn't take: read them from the refusal's `body`.
     */
    validateMapplication: (mapplication: unknown, flat = true) =>
      request<A['validateMapplication']>(
        flat ? 'mapplication-draft/validate' : 'mapplication-draft/validate?flat=false',
        { method: 'POST', body: { mapplication } }
      ),
    /**
     * Create a mapplication (`isNew: true`), or save one, replacing its whole document: a field you leave out isn't
     * kept from what was stored but takes its default, so start from the `mapplication` you opened or read, and send
     * it back whole.
     *
     * A create takes an id from {@link newMapplicationId} and no other: one you made up, one issued to someone else,
     * and the placeholder in {@link getDefaultMapplication}'s answer are all refused with 400. Because you know the id
     * before the create, a create whose answer you lost is safe to check: read the mapplication by that id, or send
     * the create again, which answers 409 once the first was made.
     *
     * `expectedUpdated` keeps a save from writing over one you never saw. Pass the `updated` that your last open,
     * read or save answered, and the save is refused with 409, storing nothing, if anyone has saved the mapplication
     * since. Only a save changes `updated`, so a publish or an export in between doesn't count. Left out, nothing is
     * compared.
     */
    saveMapplication: (mapplication: unknown, isNew: boolean, { expectedUpdated }: { expectedUpdated?: string } = {}) =>
      request<A['saveMapplication']>('mapplication-draft', {
        method: isNew ? 'POST' : 'PUT',
        body: { mapplication, expectedUpdated },
      }),

    /**
     * Upload an image of up to about 4.5 MB in one call, which answers once it's processed: fitted into `resizeWidth`
     * × `resizeHeight` pixels, 1920 × 1920 when left out, and converted to WebP, with smaller copies for narrower
     * screens. Add `kind: MediaKind.IMAGE` to the answer and it's a media item, to save in the document within a day.
     * `fileName` stores the image under that name, with `.webp` in place of its extension. A larger image goes through
     * {@link uploadMedia}, which takes up to 10 MB.
     */
    uploadImage,
    /**
     * Upload a recording of up to about 4.5 MB in one call, which answers once it's converted to one Opus file in
     * WebM, at `bitrate` kbps, 96 when left out: see {@link AudioUploadResponse}, and save it in the document within a
     * day. The file must be sent with its own `audio/*` type: any other is refused with 400, and so is a `Blob` made
     * without one. `fileName` stores it under that name, with `.webm` in place of its extension. A longer recording
     * goes through {@link uploadMedia}, which takes up to 500 MB.
     */
    uploadAudio,
    /**
     * Upload the mapplication's icon, fitted into 512 × 512 pixels and converted as {@link uploadImage} converts an
     * image, and answer its address, to put in the document as `pwa.icon`.
     */
    uploadAppIcon,
    /**
     * Ask for the address to upload a recording of up to 500 MB to, the first step {@link uploadMedia} takes for you.
     * Give the file's length in bytes as `size`: the answer's `presignedUrl` takes exactly that many, within
     * `expiresIn` seconds, for {@link uploadToPresignedUrl} to send, and {@link awaitMediaUpload} waits for its
     * `uploadId`. Each address counts against the mapplication's owner's daily limits as it's issued, whether or not
     * a file is sent to it.
     */
    getAudioPresignedUrl,
    /**
     * Ask for the address to upload an image of up to 10 MB to, the first step {@link uploadMedia} takes for you. Give
     * the file's length in bytes as `size`: the answer's `presignedUrl` takes exactly that many, within `expiresIn`
     * seconds, for {@link uploadToPresignedUrl} to send, and {@link awaitMediaUpload} waits for its `uploadId`. Each
     * address counts against the mapplication's owner's daily limits as it's issued, whether or not a file is sent
     * to it.
     */
    getImagePresignedUrl,
    /**
     * Send a file to the address {@link getImagePresignedUrl} or {@link getAudioPresignedUrl} answered, and answer
     * whether it arrived: `false` when it was refused, failed or was cancelled with `signal`. The file must be exactly
     * the `size` the address was asked for. A `fetch` you gave the client sends it too, so that `fetch` mustn't add an
     * `Authorization` header: the address refuses a request that has one.
     */
    uploadToPresignedUrl,
    /**
     * How an upload or a narration is getting on, by the `uploadId` that started it: `processing`, then `complete`
     * with what to put in the document, or `error` with a `message` saying why. An upload whose file never arrived
     * reads `processing` too. {@link awaitMediaUpload} asks for you until it's done.
     */
    getUploadStatus,
    /**
     * The first half of {@link uploadMedia}: send the file, and answer the `uploadId` that {@link awaitMediaUpload}
     * waits for. Send the next file while you wait for the last one, and the two are processed at once.
     */
    startMediaUpload,
    /**
     * The second half of {@link uploadMedia}: wait while the upload with this `uploadId` is processed, and answer the
     * media item, ready to put in the document. It waits for a narration {@link generateSpeech} started as well, as
     * `MediaUploadKind.AUDIO`. A file that can't be processed answers why as its `error`. A failed check is tried
     * again: the wait gives up after five failures in a row, answering the last, or after 16 minutes, answering
     * `error: 'Processing timed out'`.
     */
    awaitMediaUpload,
    /**
     * Upload an image of up to 10 MB or a recording of up to 500 MB, and answer once it's processed, with a media item
     * ready to put in a document's `media`, or a place's. Save the document within a day: an upload no save names
     * isn't kept. It takes the two steps of {@link startMediaUpload} and {@link awaitMediaUpload}, which you can take
     * yourself to send the next file while the last is processed.
     */
    uploadMedia,
    /**
     * Have a synthetic voice read a text aloud, and make the recording a file of the mapplication. It answers 202 at
     * once, with the `uploadId` the recording arrives under: wait for it with {@link awaitMediaUpload}, as
     * `MediaUploadKind.AUDIO`, and save it in the document within a day. `signal` cancels the request, not a
     * narration that has started.
     *
     * The mapplication must have been saved (409 until it is), and its owner's plan must include generated speech, as
     * Pro and higher do (403 otherwise). A narration costs the characters of its text, from the owner's balance, which
     * the plan adds to each month: 429 when it has fewer left than the text. One that fails gives them back.
     */
    generateSpeech,

    /** The 50 newest messages to your account, newest first: what Mapifest sends you, such as news of your plan. */
    listMessages: (): Promise<ApiResponse<MapifestMessage[]>> =>
      request<MapifestMessage[]>('messages', { method: 'GET' }),
    /** One message to your account, by its `messageId`. */
    getMessage: (id: string): Promise<ApiResponse<MapifestMessage>> =>
      send<MapifestMessage>(route`messages/${id}`, { method: 'GET' }),
    /** Mark a message to your account read, and answer it as marked. */
    markMessageRead: (id: string): Promise<ApiResponse<MapifestMessage>> =>
      send<MapifestMessage>(route`messages/${id}`, { method: 'PATCH', body: { read: true } }),
    /** Mark a message to your account unread again, and answer it as marked. */
    markMessageUnread: (id: string): Promise<ApiResponse<MapifestMessage>> =>
      send<MapifestMessage>(route`messages/${id}`, { method: 'PATCH', body: { read: false } }),
    /**
     * Delete a message to your account, and answer it as it was. Only one you sent may be deleted: one Mapifest sent
     * you is refused with 403.
     */
    deleteMessage: (id: string): Promise<ApiResponse<MapifestMessage>> =>
      send<MapifestMessage>(route`messages/${id}`, { method: 'DELETE' }),
  }
}

/**
 * A client for the Mapifest v0 API, with a method for each operation of its public reference.
 *
 * Every method that calls the API answers an `ApiResponse`, and doesn't throw when the API refuses the call or never
 * answers it. This function itself throws a `TypeError` when `options.baseUrl` isn't an absolute http or https address.
 */
export const createMapifestApi = (options: MapifestApiOptions) => createClient(options)

export type MapifestApi = ReturnType<typeof createMapifestApi>

export default createMapifestApi
