/// <reference lib="dom" />
/**
 * Your page's end of an embedded mapplication's events: `connectMapplication` connects to a published app in an
 * `<iframe>` on your page and hands you the usage events it emits, such as a place opened, a search or a share. For
 * a browser only, which is why it's `@mapifest/sdk/embed` and not part of `@mapifest/sdk`.
 */
import type {
  AnalyticsEventApplicationData,
  AnalyticsEventApplicationWithData,
  AnalyticsEventApplicationWithoutData,
} from '../dist/shared.js'

/** The kinds of message your page and the embedded app exchange, as each message's `kind` spells them. */
export enum EmbedMessageKind {
  CONNECT = 'mapifest:connect',
  READY = 'mapifest:ready',
  EVENT = 'mapifest:event',
}

/** The version of those messages this module speaks. A message of any other version is ignored. */
export const EMBED_PROTOCOL_VERSION = 1

/** The data of an event whose data has no type of its own here: names, each with a plain value. */
export type EmbedEventData = Record<string, string | number | boolean>

type EventWithData = {
  [Name in AnalyticsEventApplicationWithData]: { name: Name; data: AnalyticsEventApplicationData[Name]; at: number }
}[AnalyticsEventApplicationWithData]

type EventWithoutData = { name: AnalyticsEventApplicationWithoutData; data?: EmbedEventData; at: number }

/**
 * One usage event from the embedded app: check `name`, one of `AnalyticsEventApplication`'s values, and `data` is
 * narrowed to that event's. `at` is when the app emitted it, in milliseconds since the epoch, so an event from
 * before you connected, such as `page-load`, keeps its own time.
 */
export type MapplicationEvent = EventWithData | EventWithoutData

export type ConnectMapplicationOptions = {
  onEvent: (event: MapplicationEvent) => void
}

const FIRST_RETRY_MS = 250
const MAX_RETRY_MS = 2_000

const OPAQUE_ORIGIN = 'null'

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null

const frameOrigin = (iframe: HTMLIFrameElement) => {
  if (!iframe.src) return undefined
  try {
    const { origin } = new URL(iframe.src, iframe.ownerDocument.baseURI)
    return origin === OPAQUE_ORIGIN ? undefined : origin
  } catch {
    return undefined
  }
}

const toMapplicationEvent = (data: Record<string, unknown>): MapplicationEvent | undefined => {
  const { name, at } = data
  if (typeof name !== 'string' || typeof at !== 'number') return undefined
  return (isRecord(data.data) ? { name, data: data.data, at } : { name, at }) as MapplicationEvent
}

/**
 * Connect to the mapplication in `iframe`, and call `onEvent` for each event it emits, the ones it held from before
 * you connected included, `page-load` first. An event the app's author keeps from embedding pages
 * (`withheldEvents.host` in its document) never arrives. Only messages from that frame, and from the origin its `src`
 * names, are taken.
 *
 * It connects again by itself when the frame loads a new document. It returns a function that disconnects: it stops
 * asking, removes its listeners, and no event reaches `onEvent` after it.
 *
 * Nothing arrives from an app published without its events for embedding pages, which come with the owner's plan,
 * Pro or higher: it then goes on asking, once every two seconds, until you disconnect or the frame leaves the page.
 * Nor from a frame sandboxed without `allow-same-origin`: its origin is opaque, which only a message to every origin
 * (`'*'`) reaches, and this never sends one.
 */
export const connectMapplication = (iframe: HTMLIFrameElement, { onEvent }: ConnectMapplicationOptions) => {
  const host = iframe.ownerDocument.defaultView
  if (!host) return () => {}

  let ready = false
  let retryMs = FIRST_RETRY_MS
  let timer: ReturnType<typeof setTimeout> | undefined

  const sendConnect = () => {
    if (!iframe.isConnected) return
    const origin = frameOrigin(iframe)
    if (origin)
      iframe.contentWindow?.postMessage({ kind: EmbedMessageKind.CONNECT, version: EMBED_PROTOCOL_VERSION }, origin)
    timer = setTimeout(sendConnect, retryMs)
    retryMs = Math.min(retryMs * 2, MAX_RETRY_MS)
  }

  const startConnecting = () => {
    clearTimeout(timer)
    ready = false
    retryMs = FIRST_RETRY_MS
    sendConnect()
  }

  const onMessage = (message: MessageEvent) => {
    if (message.source !== iframe.contentWindow || message.origin !== frameOrigin(iframe)) return
    const { data } = message
    if (!isRecord(data) || data.version !== EMBED_PROTOCOL_VERSION) return
    if (data.kind === EmbedMessageKind.READY) {
      ready = true
      clearTimeout(timer)
      return
    }
    if (data.kind !== EmbedMessageKind.EVENT || !ready) return
    const event = toMapplicationEvent(data)
    if (event) onEvent(event)
  }

  host.addEventListener('message', onMessage)
  iframe.addEventListener('load', startConnecting)
  startConnecting()

  return () => {
    clearTimeout(timer)
    host.removeEventListener('message', onMessage)
    iframe.removeEventListener('load', startConnecting)
  }
}
