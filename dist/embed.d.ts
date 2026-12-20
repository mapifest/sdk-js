/**
 * Your page's end of an embedded mapplication's events: `connectMapplication` connects to a published app in an
 * `<iframe>` on your page and hands you the usage events it emits, such as a place opened, a search or a share. For
 * a browser only, which is why it's `@mapifest/sdk/embed` and not part of `@mapifest/sdk`.
 */
import { AnalyticsEventApplicationData, AnalyticsEventApplicationWithData, AnalyticsEventApplicationWithoutData } from "./shared.js";
/** The kinds of message your page and the embedded app exchange, as each message's `kind` spells them. */
export declare enum EmbedMessageKind {
  CONNECT = "mapifest:connect",
  READY = "mapifest:ready",
  EVENT = "mapifest:event"
}
/** The version of those messages this module speaks. A message of any other version is ignored. */
export declare const EMBED_PROTOCOL_VERSION = 1;
/** The data of an event whose data has no type of its own here: names, each with a plain value. */
export type EmbedEventData = Record<string, string | number | boolean>;
type EventWithData = { [Name in AnalyticsEventApplicationWithData]: {
  name: Name;
  data: AnalyticsEventApplicationData[Name];
  at: number;
}; }[AnalyticsEventApplicationWithData];
type EventWithoutData = {
  name: AnalyticsEventApplicationWithoutData;
  data?: EmbedEventData;
  at: number;
};
/**
 * One usage event from the embedded app: check `name`, one of `AnalyticsEventApplication`'s values, and `data` is
 * narrowed to that event's. `at` is when the app emitted it, in milliseconds since the epoch, so an event from
 * before you connected, such as `page-load`, keeps its own time.
 */
export type MapplicationEvent = EventWithData | EventWithoutData;
export type ConnectMapplicationOptions = {
  onEvent: (event: MapplicationEvent) => void;
};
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
export declare const connectMapplication: (iframe: HTMLIFrameElement, { onEvent }: ConnectMapplicationOptions) => () => void;
export {};