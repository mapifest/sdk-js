import type { ApiTokenScope, MediaKind } from './api-enums.js'
import type {
  Mapplication,
  MapplicationInput,
  MapplicationWithMeta,
  NewAppSettings,
  SchemaTypes,
  UtilitySchemaTypes,
} from '../dist/shared.js'

import type { MediaUploadPhase } from './client.js'

/**
 * What every answer carries, a success or a failure: the HTTP status, its text, and the address that answered.
 *
 * `status` is `0`, and `url` empty, when the client answers for itself, with no answer from the API to give: the
 * network failed, the call was refused before it was sent, an upload or a build failed, or a wait was cancelled, took
 * too long or had no build to go by. `error` then says which.
 */
export type ResponseMeta = { ok: boolean; status: number; statusText: string; url: string }
export type ApiSuccess<T> = ResponseMeta & { ok: true; data: T; error?: undefined }

/**
 * What's wrong with a document, by field: each field's path with its messages, as the API refuses one.
 *
 * ```json
 * { "error": "Validation failed",
 *   "validationErrors": { "timezone": ["Invalid input: expected string, received undefined"] } }
 * ```
 */
export type FlatValidationErrors = Record<string, string[]>

/** A string that isn't empty. */
type NonEmptyString = `${any}${string}`

export type ApiFailure = ResponseMeta & {
  ok: false
  /** What went wrong, in words for a person. Never empty, so checking it is enough to know a failure by. */
  error: NonEmptyString
  data?: undefined
  /** What's wrong with the document you sent, by field, when the API says. */
  validationErrors?: FlatValidationErrors
  /**
   * The whole answer the API sent, parsed, for anything in it besides `error` and `validationErrors`. `undefined`
   * when there was none, or it wasn't JSON.
   */
  body?: unknown
}

/**
 * What every method that calls the API answers, rather than throwing: `data`, what the API answered, or `error`, what
 * went wrong. Check `error`, and `data` is there for TypeScript too:
 *
 * ```ts
 * const { data: apps, error } = await api.listMapplications()
 * if (error) throw new Error(error)
 * ```
 *
 * `ok` tells the two apart as well, and `status` is what to act on: 401 means there's no session or it has expired,
 * 403 that the session may not do this, 409 that something got there first, and 400 that what you sent is wrong.
 */
export type ApiResponse<T> = ApiSuccess<T> | ApiFailure

/**
 * What to do with a failure, given once to `createMapifestApi` as its `handleError`, for every call the client makes:
 * `error` says what went wrong, and `failure` is the whole answer, with the `status` to act on. It must not return,
 * since the call has no data to answer with: throw, or end the process.
 *
 * TypeScript sees for itself that an arrow function doesn't return. One declared with `function` has to say so, with
 * `never` as its return type: `function handleError(error: string): never`.
 */
export type HandleError = (error: string, failure: ApiFailure) => never

/** An API token's scope, by its name or as `ApiTokenScope`'s member. */
export type Scope = `${ApiTokenScope}`

/** The scope each method needs of a session from an API token. A method that isn't here needs none. */
export type NeededScopes = {
  getProfile: 'READ'
  listMapplications: 'READ'
  listSharedMapplications: 'READ'
  getMapplication: 'READ'
  awaitPublish: 'READ'
  awaitExport: 'READ'
  getStorageStats: 'READ'
  getBuildQuota: 'READ'
  getDefaultMapplication: 'READ'
  validateMapplication: 'READ'
  getUploadStatus: 'READ'
  awaitMediaUpload: 'READ'
  listMessages: 'READ'
  getMessage: 'READ'

  createMapplication: 'WRITE'
  updateMapplication: 'WRITE'
  cloneMapplication: 'WRITE'
  deleteMapplication: 'WRITE'
  openForEditing: 'WRITE'
  newMapplicationId: 'WRITE'
  saveMapplication: 'WRITE'
  uploadImage: 'WRITE'
  uploadAudio: 'WRITE'
  uploadAppIcon: 'WRITE'
  getAudioPresignedUrl: 'WRITE'
  getImagePresignedUrl: 'WRITE'
  uploadToPresignedUrl: 'WRITE'
  startMediaUpload: 'WRITE'
  uploadMedia: 'WRITE'
  generateSpeech: 'WRITE'
  markMessageRead: 'WRITE'
  markMessageUnread: 'WRITE'
  deleteMessage: 'WRITE'

  publishMapplication: 'PUBLISH'
  unpublishMapplication: 'PUBLISH'
  exportMapplication: 'PUBLISH'
}

/** The scopes each scope includes. */
type IncludedScopes = {
  READ: never
  WRITE: 'READ'
  PUBLISH: 'READ'
  ADMIN_UI: 'READ' | 'WRITE' | 'PUBLISH'
  ADMIN: never
}

/** Which of `Methods` a session with these scopes may call. */
export type MethodsFor<Scopes extends Scope, Methods extends PropertyKey> = Methods extends keyof NeededScopes
  ? NeededScopes[Methods] extends `${Scopes}` | IncludedScopes[`${Scopes}`]
    ? Methods
    : never
  : Methods

/** The account a session belongs to, as `exchangeApiToken` and `getProfile` answer it. */
export type User = {
  userId: string
  email: string
  familyName?: string
  givenName?: string
  locale?: string
  preferredUsername?: string
  zoneinfo?: string
  /** Whether the account can also sign in through another provider than its email address and password. */
  isFederated?: boolean
  /** When the account last accepted Mapifest's terms, as an ISO 8601 time. */
  termsAcceptedAt?: string
  /**
   * On a session from {@link MapifestApi.exchangeApiToken}: the API token's scopes, which say what the session may
   * do.
   */
  scopes?: ApiTokenScope[]
  /** On a session from an API token: an id of the token that doesn't reveal the token. */
  apiTokenId?: string
}

/**
 * What `exchangeApiToken` answers: the session (`token`), which the client keeps and sends with every call, when it
 * expires (`expiresAt`, an hour after it was created), and the account it belongs to.
 */
export type LoginResponse = {
  token: string
  expiresAt: string
  user: User
}

export type UserProfileResponse = { user: User }

export type ImageUploadOptions = {
  resizeWidth?: number
  resizeHeight?: number
  /**
   * Keep the file as uploaded instead of converting it. For Mapifest administrators only: from any other account
   * the upload is refused with 403, so leave it out.
   */
  noConvert?: boolean
}

export type AudioUploadOptions = {
  bitrate?: 64 | 96 | 128 | 192 | 256 | 320
  /**
   * Keep the file as uploaded instead of converting it. For Mapifest administrators only: from any other account
   * the upload is refused with 403, so leave it out.
   */
  noConvert?: boolean
}

/**
 * The file's length in bytes, which a presign must declare: the upload address it answers takes exactly that many
 * bytes, and refuses any other length. At most 10 MB for an image and 500 MB for a recording, a megabyte being 1024²
 * bytes; more is refused with 413. `startMediaUpload` and `uploadMedia` declare `file.size` themselves.
 */
export type PresignOptions = { size: number }

/** One file of an uploaded image or recording: its address, its type, and an image's size in pixels. */
export type MediaSourceResponse = UtilitySchemaTypes['MediaSource']

/**
 * What `uploadImage` answers: the image's files, and what to store with them. Add `kind: MediaKind.IMAGE` to it, and
 * it's a media item, ready to put in a document. Save the document within a day: an upload no save names isn't kept.
 */
export type ImageUploadResponse = {
  /**
   * Every file of the image, best first: the full-size one, then smaller copies for narrower screens. Store it as
   * the item's `sources`.
   */
  sources: MediaSourceResponse[]
  /**
   * A 32-pixel copy as a `data:` address, shown blurred while the image loads. Store it as the item's
   * `placeholder`.
   */
  placeholder?: string
  /**
   * A digest of the file as uploaded, `sha256-` and the digest in base64. Store it as the item's `sourceHash`, so
   * that a later save can tell an unchanged file from a new one.
   */
  sourceHash?: string
}

export type AudioUploadMeta = {
  format?: string
  duration?: number
  bitrate?: number
  sampleRate?: number
  channels?: number
  size?: number
}

/**
 * What `uploadAudio` answers: the recording, converted to one Opus file in WebM, and what it is. Its media item is
 * `kind: MediaKind.AUDIO`, its `sources`, and the fields of `meta`, any of which may be missing when the file can't be
 * read. Save the document within a day: an upload no save names isn't kept.
 */
export type AudioUploadResponse = {
  sources: MediaSourceResponse[]
  meta: Pick<AudioUploadMeta, 'duration' | 'bitrate' | 'sampleRate' | 'channels'>
}

/** The text `generateSpeech` has read aloud, and how. */
export type GenerateSpeechBody = {
  /**
   * Plain text, 1 to 40,000 characters without leading and trailing spaces. Not Markdown: the
   * voice reads every character, so take the formatting out first.
   */
  text: string
  /** The language and region the voice speaks, such as `et-EE`: usually the app's first `locales` entry. */
  languageCode: string
  /** One of the thirty voices the API reference lists, each of which speaks every language. `Kore` when left out. */
  voice?: string
  /** The pace, as a multiple of the voice's natural one, 0.25 to 2. `1` when left out. */
  speakingRate?: number
}

/**
 * What `generateSpeech` answers, with a 202, at once: the id the recording arrives under, which
 * `awaitMediaUpload` waits for as it does an upload's.
 */
export type GenerateSpeechResponse = { uploadId: string }

export type PresignedUploadResponse = {
  uploadId: string
  presignedUrl: string
  outputUrl: string
  expiresIn: number
}

/** An upload that has been processed: its files, what to store with them, and what the file is, as `meta`. */
export type CompletedUpload<Meta> = {
  status: 'complete'
  sources: MediaSourceResponse[]
  /** For an image: its 32-pixel copy, to store as the item's `placeholder`. */
  placeholder?: string
  /** A digest of the file as uploaded, to store as the item's `sourceHash`. */
  sourceHash?: string
  meta: Meta
}

export type UploadStatusResponse =
  { status: 'processing' } | CompletedUpload<AudioUploadMeta> | { status: 'error'; message: string }

export type UploadStatus<Meta> = Exclude<UploadStatusResponse, { status: 'complete' }> | CompletedUpload<Meta>

/** A media item, as the API reference describes it. */
type PublicMediaItem<Item> = Exclude<Item, { kind: MediaKind.MODEL }>

/**
 * A media item ready to put in a document's `media`, or a place's: what `uploadMedia` and `awaitMediaUpload`
 * answer.
 */
export type UploadedMedia = PublicMediaItem<UtilitySchemaTypes['Media']>

export type UploadMediaOptions = {
  /** Called as the upload moves on to each phase, once for each. */
  onPhase?: (phase: MediaUploadPhase) => void
  /**
   * Cancels the upload while the file is being sent. Once it's sent, aborting only stops the wait: the file is
   * processed all the same, and there's nothing to undo, since an upload no save names isn't kept. A cancelled call
   * answers `error: 'Upload cancelled'`, with `status: 0`.
   */
  signal?: AbortSignal
  /**
   * The name to store the file under: letters, digits, `_`, `.` and `-`, ending in an extension, such as `hero.webp`.
   * Any other is refused with 400. Left out, the API names the file.
   */
  fileName?: string
  /** For an image: the box it's fitted into, in pixels, from 16 to 2560. Both are 1920 when left out. */
  resizeWidth?: number
  resizeHeight?: number
  /** For a recording: the bitrate to convert it at, in kbps. 96 when left out. */
  bitrate?: AudioUploadOptions['bitrate']
  /**
   * Keep the file as uploaded instead of converting it. For Mapifest administrators only: from any other account
   * the upload is refused with 403, so leave it out.
   */
  noConvert?: boolean
}

/**
 * A mapplication's state, which Mapifest keeps beside its document in every answer. A save ignores these fields,
 * even when you send them back.
 *
 * `slug` is the published app's address, `{slug}.mapifest.app`, while it's published, and cleared when it's
 * unpublished. The address to publish at next is the document's `desiredSlug`, which you edit.
 */
export type MapplicationRecord = {
  owner: string
  id: string
  created: string
  updated: string
  /**
   * How many times the mapplication has been built: each publish and each export adds one, a failed one too. Absent
   * or 0 means never built.
   */
  version?: number
  published?: string
  /**
   * `true` from the start of a publish until it ends. A publish that ended without clearing it leaves it `true`
   * until a publish or an export with `force: true` clears it.
   */
  publishInProgress: boolean
  /** Why the last publish failed, in words for a person. Cleared when a publish starts, and by an unpublish. */
  publishError?: string
  slug?: string
  showcase?: {
    name: string
    title?: string
    description?: string
    icon: string
    url: string
    /**
     * The published app's language, its first `locales` entry. Absent on some older apps until they're published
     * again.
     */
    locale?: string
    /**
     * The app's cover picture, the first on its card, with its other widths in `srcSet`, as an HTML `srcset`. Absent
     * when the app has none, or shows Mapifest's default picture.
     */
    cover?: { url: string; srcSet?: string }
    /** The address of the app's wide screenshot, from its `pwa.screenshots`. */
    screenshot?: string
    /**
     * How many places the app has, how many of those have a narration, and how many routes it has. Absent on some
     * older apps until they're published again.
     */
    counts?: { places: number; audioPlaces: number; routes: number }
    /**
     * Up to four of the app's places, in its own order: the first it lists that have a title and a picture. A place's
     * page in the app is at the app's `url` followed by `place/` and the place's `id`. The `id` is absent on some
     * older apps until they're published again.
     */
    places?: { id?: string; name: string; image: { url: string; srcSet?: string }; hasAudio: boolean }[]
  }
  /**
   * `true` from the start of an export until it ends. An export that ended without clearing it leaves it `true`
   * until a publish or an export with `force: true` clears it.
   */
  exportInProgress?: boolean
  /** Why the last export failed, in words for a person. Cleared when an export starts. */
  exportError?: string
  /**
   * The last export that succeeded: `url` is where to download it, for a day after the export, `baseUrl` the address
   * it was built for, and `version` the build it was. `isDetailReduced` is `true` when the map's border was too large
   * for every detail inside it, and absent otherwise.
   */
  lastExport?: {
    url: string
    created: string
    version: number
    baseUrl: string
    isDetailReduced?: boolean
  }
}

/**
 * The five settings you edit beside the document, which go in `mapplication` with it. One you leave out of a save stays
 * as it was, where a field of the document takes its default.
 */
export type MapplicationSettings = {
  adminIds?: string[]
  listed?: boolean
  /** The address to publish at: `my-app` publishes at `my-app.mapifest.app`. */
  desiredSlug?: string
  /**
   * The https address where you'll host an export of the mapplication, such as `https://example.com/my-app/`: see
   * `exportMapplication`. `''` clears it. A save checks it and normalises it.
   */
  exportBaseUrl?: string
  /**
   * Whether the published app collects visitor statistics. Absent means it doesn't: read it as
   * `analyticsEnabled === true`.
   */
  analyticsEnabled?: boolean
}

/** A card's media, each item as {@link PublicMediaItem}. */
type PublicMedia<Items> = Items extends ReadonlyArray<infer Item> ? PublicMediaItem<Item>[] : Items

/**
 * A place of either kind, or a route's card, as the API reference describes it: each member of a union by itself,
 * and anything that isn't an object, such as an optional card's `undefined`, as it is.
 */
type PublicCard<Card> = Card extends object
  ? {
      [Key in keyof Card as Key extends 'preloadMapImage' ? never : Key]: Key extends 'media'
        ? PublicMedia<Card[Key]>
        : Card[Key]
    }
  : Card

/** A route, as the API reference describes it, with its card as {@link PublicCard}. */
type PublicRoute<Route> = { [Key in keyof Route]: Key extends 'card' ? PublicCard<Route[Key]> : Route[Key] }

/**
 * A document's map, as the API reference describes it, with its places as {@link PublicCard} and its routes as
 * {@link PublicRoute}.
 */
type PublicMap<Shape> = {
  [Key in keyof Shape]: Shape[Key] extends ReadonlyArray<infer Item>
    ? Key extends 'places'
      ? PublicCard<Item>[]
      : Key extends 'routes'
        ? PublicRoute<Item>[]
        : Shape[Key]
    : Shape[Key]
}

/** A document as the API reference describes it, with its map as {@link PublicMap}. */
type PublicDocument<Shape> = {
  [Key in keyof Shape as Key extends 'preloadMapImage' ? never : Key]: Key extends 'map'
    ? PublicMap<Shape[Key]>
    : Key extends 'media'
      ? PublicMedia<Shape[Key]>
      : Shape[Key]
}

/**
 * A mapplication's document as the API answers it: the document, its `meta`, and the five
 * {@link MapplicationSettings} you edit with it. It goes back unchanged as the `mapplication` of a save.
 */
export type WireMapplication = PublicDocument<MapplicationWithMeta> & MapplicationSettings

export type MapplicationResponse = {
  mapplication: WireMapplication
} & MapplicationRecord

/** What `getMapplication(id)` answers. */
export type GetMapplicationResponse = MapplicationResponse

/**
 * What a save answers: what `getMapplication` does, with the `updated` the save gave it, for your next save to send
 * as `expectedUpdated`. `missingUploads` is there only when files are gone: the addresses, as the document has them, of
 * uploads that no save had named within a day. The rest is saved, so upload those files again and save.
 */
export type SaveMapplicationResponse = MapplicationResponse & { missingUploads?: string[] }

/**
 * What opening a mapplication for editing did to a document stored at an older schema version, by `kind`
 * (`MigrationOutcome`): `MIGRATED` from `from`, the version it's stored at, or `REFUSED`, with a `reason` that
 * completes the sentence "The document …".
 */
export type MapplicationMigration = SchemaTypes['MapplicationMigration']

/**
 * What `openForEditing(id)` answers: {@link MapplicationResponse}, plus `migration` when the stored
 * document isn't at the current schema version. The API migrates it on the way out and stores
 * nothing; your next save stores whatever `mapplication` then holds, validated as every save is.
 * Its `updated` is what that save sends as `expectedUpdated`, to be refused if anyone has saved since.
 *
 * - **absent**: the stored document is current, and `mapplication` is it.
 * - **`MIGRATED`**: `mapplication` is the document migrated from `from`, the version it's stored
 *   at. Saving it is what moves the stored copy on.
 * - **`REFUSED`**: `mapplication` is the stored document, untouched, and `reason` says why the API
 *   wouldn't migrate it: no `schemaVersion`, a version it has no step from, a result the current
 *   schema refuses, or one a save would drop data from.
 */
export type OpenForEditingResponse = MapplicationResponse & { migration?: MapplicationMigration }

/** A mapplication that is live, at `{slug}.mapifest.app`, as `awaitPublish` answers it. */
export type Published<Response> = Response & Required<Pick<MapplicationRecord, 'published' | 'slug'>>

/** A mapplication whose last export is there to download, as `awaitExport` answers it. */
export type WithExport<Response> = Response & Required<Pick<MapplicationRecord, 'lastExport'>>

/**
 * What `listMapplications` tells of a mapplication's document: these fields and no others. Read the whole document
 * with `getMapplication`.
 */
export type MapplicationSummary = Pick<
  WireMapplication,
  'name' | 'title' | 'meta' | 'adminIds' | 'listed' | 'desiredSlug' | 'exportBaseUrl' | 'analyticsEnabled'
> & {
  /**
   * The app's icon and colour. Either may be missing from a document that isn't valid, which is listed all the
   * same.
   */
  pwa: Partial<Pick<WireMapplication['pwa'], 'icon' | 'themeColor'>>
}

/**
 * One mapplication in `listMapplications`: its state, as in {@link MapplicationRecord} without `showcase`, and a
 * {@link MapplicationSummary} of its document under `mapplication`.
 */
export type MapplicationSummaryResponse = {
  mapplication: MapplicationSummary
} & Omit<MapplicationRecord, 'showcase'>

export type ListMapplicationsResponse = MapplicationSummaryResponse[]

/**
 * What `cloneMapplication` takes: the copy's `name`, and what it's to start with. Each of the others is a document's
 * field or one of the {@link MapplicationSettings}, under the same name, and one you leave out, inside `map` and its
 * `display` too, stays as the copy would have had it.
 */
export type CloneMapplicationOptions = { name?: string } & NewAppSettings

/**
 * What `cloneMapplication` answers, as `getMapplication` does: the new mapplication, which is yours, with an `id` of
 * its own, not the original's.
 */
export type CloneMapplicationResponse = MapplicationResponse

export type DeleteMapplicationResponse = {
  success: boolean
  deletedCount: number
}

export type PublishMapplicationResponse = {
  success: boolean
  message: string
}

export type UnpublishMapplicationResponse = {
  success: boolean
}

export type ExportMapplicationResponse = {
  success: boolean
  message: string
}

/**
 * Today's publishes of your own mapplications, an export counting as one: how many your plan gives (`limit`), how
 * many are used, how many are left, and when the count starts again (`resetsAt`, midnight in Helsinki). Read
 * `remaining` rather than working it out.
 *
 * An account with no daily limit answers `unlimited: true`, with `null` for `limit` and `remaining`: read `unlimited`
 * first, or take `null` as no limit, and never subtract.
 */
export type BuildQuotaResponse = {
  used: number
  /** `null` when there's no daily limit. */
  limit: number | null
  /** `null` when there's no daily limit. */
  remaining: number | null
  resetsAt: string
  /** `true` when there's no daily limit, and absent otherwise. */
  unlimited?: boolean
}

/**
 * What `validateMapplication` answers for a valid document: the document with its defaults filled in, as it would
 * be stored, without its `meta` and the settings that go beside it.
 */
export type ValidateMapplicationResponse = {
  [Key in keyof PublicDocument<Mapplication>]: PublicDocument<Mapplication>[Key]
}

/**
 * What `getDefaultMapplication` answers: the document a new mapplication starts from, with the defaults filled in
 * and the language and time zone taken from your account. It has no `name` or `title`, and a `timezone` only when
 * your account has one, and a save needs all three. Its `id` is a placeholder that a create refuses: use the one
 * `newMapplicationId` answers.
 */
export type DefaultMapplicationResponse = {
  mapplication: Partial<PublicDocument<MapplicationInput>>
}

/** A document to create a mapplication from, as {@link NewMapplication} describes it. */
export type NewDocument<Shape extends { map: unknown; name: unknown; pwa: unknown; title: unknown }> = Pick<
  Shape,
  'name' | 'title'
> &
  Partial<Omit<Shape, 'id' | 'map' | 'name' | 'pwa' | 'title'>> & {
    map?: Partial<Shape['map']>
    pwa?: Partial<Shape['pwa']>
  } & MapplicationSettings

/**
 * What `createMapplication` takes: a document's `name` and `title`, and any other field you want to set, the five
 * {@link MapplicationSettings} included. The defaults fill in what you leave out, inside `map` and `pwa` too, so
 * `map: { places }` is enough of a map. It takes no `id`, since the API issues one.
 */
export type NewMapplication = {
  [Key in keyof NewDocument<PublicDocument<MapplicationInput>>]: NewDocument<PublicDocument<MapplicationInput>>[Key]
}

/**
 * What `newMapplicationId` answers: the id to create a new mapplication with, issued to you alone. A create takes no
 * other, and it doesn't expire.
 */
export type NewMapplicationIdResponse = {
  id: string
}

/** What `getStorageStats` answers: how much storage the mapplication takes, in bytes. */
export type StorageStatsResponse = {
  /** The mapplication as saved: its document and its media. */
  mapplicationSize: number
  /** The published app, 0 while it isn't published. */
  mapplicationLiveSize: number
  totalSize: number
  fileCount: number
}
