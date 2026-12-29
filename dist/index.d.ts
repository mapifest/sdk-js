/**
 * A typed client for the Mapifest v0 API. Start with `createMapifestApi`, whose methods answer an `ApiResponse`
 * rather than throw, and write the values the document's types ask for with the enums here, such as
 * `PlaceKind.POINT` for a place's `kind`.
 */
import { AnalyticsEventApplication, ApiTokenScope, InstallAnswer, MapifestMessage, MapifestMessageKind, Mapplication, MapplicationInput, MapplicationWithMeta, MediaKind, MigrationOutcome, NewAppSettings, OfflineLevel, PlaceKind, PlaceShapeKind, ReceiverKind, RoutePointKind, RoutingMode, RoutingProvider, SchemaTypes, StrokeStyle, StyleCategory, TimeTableEntryKind, UtilitySchemaTypes, Weekday } from "./shared.js";
/**
 * What every answer carries, a success or a failure: the HTTP status, its text, and the address that answered.
 *
 * `status` is `0`, and `url` empty, when the client answers for itself, with no answer from the API to give: the
 * network failed, the call was refused before it was sent, an upload or a build failed, or a wait was cancelled, took
 * too long or had no build to go by. `error` then says which.
 */
type ResponseMeta = {
  ok: boolean;
  status: number;
  statusText: string;
  url: string;
};
type ApiSuccess<T> = ResponseMeta & {
  ok: true;
  data: T;
  error?: undefined;
};
/**
 * What's wrong with a document, by field: each field's path with its messages, as the API refuses one.
 *
 * ```json
 * { "error": "Validation failed",
 *   "validationErrors": { "timezone": ["Invalid input: expected string, received undefined"] } }
 * ```
 */
type FlatValidationErrors = Record<string, string[]>;
/** A string that isn't empty. */
type NonEmptyString = `${any}${string}`;
type ApiFailure = ResponseMeta & {
  ok: false;
  /** What went wrong, in words for a person. Never empty, so checking it is enough to know a failure by. */
  error: NonEmptyString;
  data?: undefined;
  /** What's wrong with the document you sent, by field, when the API says. */
  validationErrors?: FlatValidationErrors;
  /**
   * The whole answer the API sent, parsed, for anything in it besides `error` and `validationErrors`. `undefined`
   * when there was none, or it wasn't JSON.
   */
  body?: unknown;
};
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
type ApiResponse<T> = ApiSuccess<T> | ApiFailure;
/**
 * What to do with a failure, given once to `createMapifestApi` as its `handleError`, for every call the client makes:
 * `error` says what went wrong, and `failure` is the whole answer, with the `status` to act on. It must not return,
 * since the call has no data to answer with: throw, or end the process.
 *
 * TypeScript sees for itself that an arrow function doesn't return. One declared with `function` has to say so, with
 * `never` as its return type: `function handleError(error: string): never`.
 */
type HandleError = (error: string, failure: ApiFailure) => never;
/** An API token's scope, by its name or as `ApiTokenScope`'s member. */
type Scope = `${ApiTokenScope}`;
/** The scope each method needs of a session from an API token. A method that isn't here needs none. */
type NeededScopes = {
  getProfile: 'READ';
  listMapplications: 'READ';
  listSharedMapplications: 'READ';
  getMapplication: 'READ';
  awaitPublish: 'READ';
  awaitExport: 'READ';
  getStorageStats: 'READ';
  getBuildQuota: 'READ';
  getDefaultMapplication: 'READ';
  validateMapplication: 'READ';
  getUploadStatus: 'READ';
  awaitMediaUpload: 'READ';
  listMessages: 'READ';
  getMessage: 'READ';
  createMapplication: 'WRITE';
  updateMapplication: 'WRITE';
  cloneMapplication: 'WRITE';
  deleteMapplication: 'WRITE';
  openForEditing: 'WRITE';
  newMapplicationId: 'WRITE';
  saveMapplication: 'WRITE';
  uploadImage: 'WRITE';
  uploadAudio: 'WRITE';
  uploadAppIcon: 'WRITE';
  getAudioPresignedUrl: 'WRITE';
  getImagePresignedUrl: 'WRITE';
  uploadToPresignedUrl: 'WRITE';
  startMediaUpload: 'WRITE';
  uploadMedia: 'WRITE';
  generateSpeech: 'WRITE';
  markMessageRead: 'WRITE';
  markMessageUnread: 'WRITE';
  deleteMessage: 'WRITE';
  publishMapplication: 'PUBLISH';
  unpublishMapplication: 'PUBLISH';
  exportMapplication: 'PUBLISH';
};
/** The scopes each scope includes. */
type IncludedScopes = {
  READ: never;
  WRITE: 'READ';
  PUBLISH: 'READ';
  ADMIN_UI: 'READ' | 'WRITE' | 'PUBLISH';
  ADMIN: never;
};
/** Which of `Methods` a session with these scopes may call. */
type MethodsFor<Scopes extends Scope, Methods extends PropertyKey> = Methods extends keyof NeededScopes ? NeededScopes[Methods] extends `${Scopes}` | IncludedScopes[`${Scopes}`] ? Methods : never : Methods;
/** The account a session belongs to, as `exchangeApiToken` and `getProfile` answer it. */
type User = {
  userId: string;
  email: string;
  familyName?: string;
  givenName?: string;
  locale?: string;
  preferredUsername?: string;
  zoneinfo?: string;
  /** Whether the account can also sign in through another provider than its email address and password. */
  isFederated?: boolean;
  /** When the account last accepted Mapifest's terms, as an ISO 8601 time. */
  termsAcceptedAt?: string;
  /**
   * On a session from {@link MapifestApi.exchangeApiToken}: the API token's scopes, which say what the session may
   * do.
   */
  scopes?: ApiTokenScope[];
  /** On a session from an API token: an id of the token that doesn't reveal the token. */
  apiTokenId?: string;
};
/**
 * What `exchangeApiToken` answers: the session (`token`), which the client keeps and sends with every call, when it
 * expires (`expiresAt`, an hour after it was created), and the account it belongs to.
 */
type LoginResponse = {
  token: string;
  expiresAt: string;
  user: User;
};
type UserProfileResponse = {
  user: User;
};
type ImageUploadOptions = {
  resizeWidth?: number;
  resizeHeight?: number;
  /**
   * Keep the file as uploaded instead of converting it. For Mapifest administrators only: from any other account
   * the upload is refused with 403, so leave it out.
   */
  noConvert?: boolean;
};
type AudioUploadOptions = {
  bitrate?: 64 | 96 | 128 | 192 | 256 | 320;
  /**
   * Keep the file as uploaded instead of converting it. For Mapifest administrators only: from any other account
   * the upload is refused with 403, so leave it out.
   */
  noConvert?: boolean;
};
/**
 * The file's length in bytes, which a presign must declare: the upload address it answers takes exactly that many
 * bytes, and refuses any other length. At most 10 MB for an image and 500 MB for a recording, a megabyte being 1024²
 * bytes; more is refused with 413. `startMediaUpload` and `uploadMedia` declare `file.size` themselves.
 */
type PresignOptions = {
  size: number;
};
/** One file of an uploaded image or recording: its address, its type, and an image's size in pixels. */
type MediaSourceResponse = UtilitySchemaTypes['MediaSource'];
/**
 * What `uploadImage` answers: the image's files, and what to store with them. Add `kind: MediaKind.IMAGE` to it, and
 * it's a media item, ready to put in a document. Save the document within a day: an upload no save names isn't kept.
 */
type ImageUploadResponse = {
  /**
   * Every file of the image, best first: the full-size one, then smaller copies for narrower screens. Store it as
   * the item's `sources`.
   */
  sources: MediaSourceResponse[];
  /**
   * A 32-pixel copy as a `data:` address, shown blurred while the image loads. Store it as the item's
   * `placeholder`.
   */
  placeholder?: string;
  /**
   * A digest of the file as uploaded, `sha256-` and the digest in base64. Store it as the item's `sourceHash`, so
   * that a later save can tell an unchanged file from a new one.
   */
  sourceHash?: string;
};
type AudioUploadMeta = {
  format?: string;
  duration?: number;
  bitrate?: number;
  sampleRate?: number;
  channels?: number;
  size?: number;
};
/**
 * What `uploadAudio` answers: the recording, converted to one Opus file in WebM, and what it is. Its media item is
 * `kind: MediaKind.AUDIO`, its `sources`, and the fields of `meta`, any of which may be missing when the file can't be
 * read. Save the document within a day: an upload no save names isn't kept.
 */
type AudioUploadResponse = {
  sources: MediaSourceResponse[];
  meta: Pick<AudioUploadMeta, 'duration' | 'bitrate' | 'sampleRate' | 'channels'>;
};
/** The text `generateSpeech` has read aloud, and how. */
type GenerateSpeechBody = {
  /**
   * Plain text, 1 to 40,000 characters without leading and trailing spaces. Not Markdown: the
   * voice reads every character, so take the formatting out first.
   */
  text: string;
  /** The language and region the voice speaks, such as `et-EE`: usually the app's first `locales` entry. */
  languageCode: string;
  /** One of the thirty voices the API reference lists, each of which speaks every language. `Kore` when left out. */
  voice?: string;
  /** The pace, as a multiple of the voice's natural one, 0.25 to 2. `1` when left out. */
  speakingRate?: number;
};
/**
 * What `generateSpeech` answers, with a 202, at once: the id the recording arrives under, which
 * `awaitMediaUpload` waits for as it does an upload's.
 */
type GenerateSpeechResponse = {
  uploadId: string;
};
type PresignedUploadResponse = {
  uploadId: string;
  presignedUrl: string;
  outputUrl: string;
  expiresIn: number;
};
/** An upload that has been processed: its files, what to store with them, and what the file is, as `meta`. */
type CompletedUpload<Meta> = {
  status: 'complete';
  sources: MediaSourceResponse[];
  /** For an image: its 32-pixel copy, to store as the item's `placeholder`. */
  placeholder?: string;
  /** A digest of the file as uploaded, to store as the item's `sourceHash`. */
  sourceHash?: string;
  meta: Meta;
};
type UploadStatusResponse = {
  status: 'processing';
} | CompletedUpload<AudioUploadMeta> | {
  status: 'error';
  message: string;
};
/** A media item, as the API reference describes it. */
type PublicMediaItem<Item> = Exclude<Item, {
  kind: MediaKind.MODEL;
}>;
/**
 * A media item ready to put in a document's `media`, or a place's: what `uploadMedia` and `awaitMediaUpload`
 * answer.
 */
type UploadedMedia = PublicMediaItem<UtilitySchemaTypes['Media']>;
type UploadMediaOptions = {
  /** Called as the upload moves on to each phase, once for each. */
  onPhase?: (phase: MediaUploadPhase) => void;
  /**
   * Cancels the upload while the file is being sent. Once it's sent, aborting only stops the wait: the file is
   * processed all the same, and there's nothing to undo, since an upload no save names isn't kept. A cancelled call
   * answers `error: 'Upload cancelled'`, with `status: 0`.
   */
  signal?: AbortSignal;
  /**
   * The name to store the file under: letters, digits, `_`, `.` and `-`, ending in an extension, such as `hero.webp`.
   * Any other is refused with 400. Left out, the API names the file.
   */
  fileName?: string;
  /** For an image: the box it's fitted into, in pixels, from 16 to 2560. Both are 1920 when left out. */
  resizeWidth?: number;
  resizeHeight?: number;
  /** For a recording: the bitrate to convert it at, in kbps. 96 when left out. */
  bitrate?: AudioUploadOptions['bitrate'];
  /**
   * Keep the file as uploaded instead of converting it. For Mapifest administrators only: from any other account
   * the upload is refused with 403, so leave it out.
   */
  noConvert?: boolean;
};
/**
 * A mapplication's state, which Mapifest keeps beside its document in every answer. A save ignores these fields,
 * even when you send them back.
 *
 * `slug` is the published app's address, `{slug}.mapifest.app`, while it's published, and cleared when it's
 * unpublished. The address to publish at next is the document's `desiredSlug`, which you edit.
 */
type MapplicationRecord = {
  owner: string;
  id: string;
  created: string;
  updated: string;
  /**
   * How many times the mapplication has been built: each publish and each export adds one, a failed one too. Absent
   * or 0 means never built.
   */
  version?: number;
  published?: string;
  /**
   * `true` from the start of a publish until it ends. A publish that ended without clearing it leaves it `true`
   * until a publish or an export with `force: true` clears it.
   */
  publishInProgress: boolean;
  /** Why the last publish failed, in words for a person. Cleared when a publish starts, and by an unpublish. */
  publishError?: string;
  slug?: string;
  showcase?: {
    name: string;
    title?: string;
    description?: string;
    icon: string;
    url: string;
    /**
     * The published app's language, its first `locales` entry. Absent on some older apps until they're published
     * again.
     */
    locale?: string;
    /**
     * The app's cover picture, the first on its card, with its other widths in `srcSet`, as an HTML `srcset`. Absent
     * when the app has none, or shows Mapifest's default picture.
     */
    cover?: {
      url: string;
      srcSet?: string;
    };
    /** The address of the app's wide screenshot, from its `pwa.screenshots`. */
    screenshot?: string;
    /**
     * How many places the app has, how many of those have a narration, and how many routes it has. Absent on some
     * older apps until they're published again.
     */
    counts?: {
      places: number;
      audioPlaces: number;
      routes: number;
    };
    /**
     * Up to four of the app's places, in its own order: the first it lists that have a title and a picture. A place's
     * page in the app is at the app's `url` followed by `place/` and the place's `id`. The `id` is absent on some
     * older apps until they're published again.
     */
    places?: {
      id?: string;
      name: string;
      image: {
        url: string;
        srcSet?: string;
      };
      hasAudio: boolean;
    }[];
  };
  /**
   * `true` from the start of an export until it ends. An export that ended without clearing it leaves it `true`
   * until a publish or an export with `force: true` clears it.
   */
  exportInProgress?: boolean;
  /** Why the last export failed, in words for a person. Cleared when an export starts. */
  exportError?: string;
  /**
   * The last export that succeeded: `url` is where to download it, for a day after the export, `baseUrl` the address
   * it was built for, and `version` the build it was. `isDetailReduced` is `true` when the map's border was too large
   * for every detail inside it, and absent otherwise.
   */
  lastExport?: {
    url: string;
    created: string;
    version: number;
    baseUrl: string;
    isDetailReduced?: boolean;
  };
};
/**
 * The five settings you edit beside the document, which go in `mapplication` with it. One you leave out of a save stays
 * as it was, where a field of the document takes its default.
 */
type MapplicationSettings = {
  adminIds?: string[];
  listed?: boolean;
  /** The address to publish at: `my-app` publishes at `my-app.mapifest.app`. */
  desiredSlug?: string;
  /**
   * The https address where you'll host an export of the mapplication, such as `https://example.com/my-app/`: see
   * `exportMapplication`. `''` clears it. A save checks it and normalises it.
   */
  exportBaseUrl?: string;
  /**
   * Whether the published app collects visitor statistics. Absent means it doesn't: read it as
   * `analyticsEnabled === true`.
   */
  analyticsEnabled?: boolean;
};
/** A card's media, each item as {@link PublicMediaItem}. */
type PublicMedia<Items> = Items extends ReadonlyArray<infer Item> ? PublicMediaItem<Item>[] : Items;
/**
 * A place of either kind, or a route's card, as the API reference describes it: each member of a union by itself,
 * and anything that isn't an object, such as an optional card's `undefined`, as it is.
 */
type PublicCard<Card> = Card extends object ? { [Key in keyof Card as Key extends 'preloadMapImage' ? never : Key]: Key extends 'media' ? PublicMedia<Card[Key]> : Card[Key]; } : Card;
/** A route, as the API reference describes it, with its card as {@link PublicCard}. */
type PublicRoute<Route> = { [Key in keyof Route]: Key extends 'card' ? PublicCard<Route[Key]> : Route[Key]; };
/**
 * A document's map, as the API reference describes it, with its places as {@link PublicCard} and its routes as
 * {@link PublicRoute}.
 */
type PublicMap<Shape> = { [Key in keyof Shape]: Shape[Key] extends ReadonlyArray<infer Item> ? Key extends 'places' ? PublicCard<Item>[] : Key extends 'routes' ? PublicRoute<Item>[] : Shape[Key] : Shape[Key]; };
/** A document as the API reference describes it, with its map as {@link PublicMap}. */
type PublicDocument<Shape> = { [Key in keyof Shape as Key extends 'preloadMapImage' ? never : Key]: Key extends 'map' ? PublicMap<Shape[Key]> : Key extends 'media' ? PublicMedia<Shape[Key]> : Shape[Key]; };
/**
 * A mapplication's document as the API answers it: the document, its `meta`, and the five
 * {@link MapplicationSettings} you edit with it. It goes back unchanged as the `mapplication` of a save.
 */
type WireMapplication = PublicDocument<MapplicationWithMeta> & MapplicationSettings;
type MapplicationResponse = {
  mapplication: WireMapplication;
} & MapplicationRecord;
/** What `getMapplication(id)` answers. */
type GetMapplicationResponse = MapplicationResponse;
/**
 * What a save answers: what `getMapplication` does, with the `updated` the save gave it, for your next save to send
 * as `expectedUpdated`. `missingUploads` is there only when files are gone: the addresses, as the document has them, of
 * uploads that no save had named within a day. The rest is saved, so upload those files again and save.
 */
type SaveMapplicationResponse = MapplicationResponse & {
  missingUploads?: string[];
};
/**
 * What opening a mapplication for editing did to a document stored at an older schema version, by `kind`
 * (`MigrationOutcome`): `MIGRATED` from `from`, the version it's stored at, or `REFUSED`, with a `reason` that
 * completes the sentence "The document …".
 */
type MapplicationMigration = SchemaTypes['MapplicationMigration'];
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
type OpenForEditingResponse = MapplicationResponse & {
  migration?: MapplicationMigration;
};
/** A mapplication that is live, at `{slug}.mapifest.app`, as `awaitPublish` answers it. */
type Published<Response> = Response & Required<Pick<MapplicationRecord, 'published' | 'slug'>>;
/** A mapplication whose last export is there to download, as `awaitExport` answers it. */
type WithExport<Response> = Response & Required<Pick<MapplicationRecord, 'lastExport'>>;
/**
 * What `listMapplications` tells of a mapplication's document: these fields and no others. Read the whole document
 * with `getMapplication`.
 */
type MapplicationSummary = Pick<WireMapplication, 'name' | 'title' | 'meta' | 'adminIds' | 'listed' | 'desiredSlug' | 'exportBaseUrl' | 'analyticsEnabled'> & {
  /**
   * The app's icon and colour. Either may be missing from a document that isn't valid, which is listed all the
   * same.
   */
  pwa: Partial<Pick<WireMapplication['pwa'], 'icon' | 'themeColor'>>;
};
/**
 * One mapplication in `listMapplications`: its state, as in {@link MapplicationRecord} without `showcase`, and a
 * {@link MapplicationSummary} of its document under `mapplication`.
 */
type MapplicationSummaryResponse = {
  mapplication: MapplicationSummary;
} & Omit<MapplicationRecord, 'showcase'>;
type ListMapplicationsResponse = MapplicationSummaryResponse[];
/**
 * What `cloneMapplication` takes: the copy's `name`, and what it's to start with. Each of the others is a document's
 * field or one of the {@link MapplicationSettings}, under the same name, and one you leave out, inside `map` and its
 * `display` too, stays as the copy would have had it.
 */
type CloneMapplicationOptions = {
  name?: string;
} & NewAppSettings;
/**
 * What `cloneMapplication` answers, as `getMapplication` does: the new mapplication, which is yours, with an `id` of
 * its own, not the original's.
 */
type CloneMapplicationResponse = MapplicationResponse;
type DeleteMapplicationResponse = {
  success: boolean;
  deletedCount: number;
};
type PublishMapplicationResponse = {
  success: boolean;
  message: string;
};
type UnpublishMapplicationResponse = {
  success: boolean;
};
type ExportMapplicationResponse = {
  success: boolean;
  message: string;
};
/**
 * Today's publishes of your own mapplications, an export counting as one: how many your plan gives (`limit`), how
 * many are used, how many are left, and when the count starts again (`resetsAt`, midnight in Helsinki). Read
 * `remaining` rather than working it out.
 *
 * An account with no daily limit answers `unlimited: true`, with `null` for `limit` and `remaining`: read `unlimited`
 * first, or take `null` as no limit, and never subtract.
 */
type BuildQuotaResponse = {
  used: number;
  /** `null` when there's no daily limit. */
  limit: number | null;
  /** `null` when there's no daily limit. */
  remaining: number | null;
  resetsAt: string;
  /** `true` when there's no daily limit, and absent otherwise. */
  unlimited?: boolean;
};
/**
 * What `validateMapplication` answers for a valid document: the document with its defaults filled in, as it would
 * be stored, without its `meta` and the settings that go beside it.
 */
type ValidateMapplicationResponse = { [Key in keyof PublicDocument<Mapplication>]: PublicDocument<Mapplication>[Key]; };
/**
 * What `getDefaultMapplication` answers: the document a new mapplication starts from, with the defaults filled in
 * and the language and time zone taken from your account. It has no `name` or `title`, and a `timezone` only when
 * your account has one, and a save needs all three. Its `id` is a placeholder that a create refuses: use the one
 * `newMapplicationId` answers.
 */
type DefaultMapplicationResponse = {
  mapplication: Partial<PublicDocument<MapplicationInput>>;
};
/** A document to create a mapplication from, as {@link NewMapplication} describes it. */
type NewDocument<Shape extends {
  map: unknown;
  name: unknown;
  pwa: unknown;
  title: unknown;
}> = Pick<Shape, 'name' | 'title'> & Partial<Omit<Shape, 'id' | 'map' | 'name' | 'pwa' | 'title'>> & {
  map?: Partial<Shape['map']>;
  pwa?: Partial<Shape['pwa']>;
} & MapplicationSettings;
/**
 * What `createMapplication` takes: a document's `name` and `title`, and any other field you want to set, the five
 * {@link MapplicationSettings} included. The defaults fill in what you leave out, inside `map` and `pwa` too, so
 * `map: { places }` is enough of a map. It takes no `id`, since the API issues one.
 */
type NewMapplication = { [Key in keyof NewDocument<PublicDocument<MapplicationInput>>]: NewDocument<PublicDocument<MapplicationInput>>[Key]; };
/**
 * What `newMapplicationId` answers: the id to create a new mapplication with, issued to you alone. A create takes no
 * other, and it doesn't expire.
 */
type NewMapplicationIdResponse = {
  id: string;
};
/** What `getStorageStats` answers: how much storage the mapplication takes, in bytes. */
type StorageStatsResponse = {
  /** The mapplication as saved: its document and its media. */
  mapplicationSize: number;
  /** The published app, 0 while it isn't published. */
  mapplicationLiveSize: number;
  totalSize: number;
  fileCount: number;
};
type UrlLike = string | URL;
/**
 * A `fetch` of your own, for the client to call the API with: one that goes through a proxy or an agent, or a stub
 * for your tests.
 */
type FetchLike = (input: UrlLike, init?: RequestInit) => Promise<Response>;
type ClientOptions = {
  /**
   * The API's address, with its version: `https://api.mapifest.com/v0`, with or without a trailing slash.
   *
   * It must be an absolute http or https address: `createMapifestApi` throws a `TypeError` naming this option when
   * it isn't, such as for a path on its own (`/api/v0`). The client doesn't check the version, so an address without
   * `/v0` sends every call to the wrong place.
   */
  baseUrl: UrlLike;
  /**
   * A session to start with, such as one you stored from an earlier run (see `getToken`). Not your API token, which
   * the API refuses here: a session is what {@link MapifestApi.exchangeApiToken} answers. Left out, the client has
   * no session until `exchangeApiToken` gets one.
   */
  token?: string;
  /** An id of your own for the calls this client makes, sent with each as its `x-request-id` header. */
  requestId?: string;
  fetch?: FetchLike;
};
/** The options of a client whose methods answer an `ApiResponse`, for you to check. */
type MapifestApiOptions = ClientOptions & {
  /** Set it, and the client's methods answer their data alone: see {@link MapifestDataApiOptions}. */
  handleError?: undefined;
};
/** The options of a client whose methods answer their data alone, and hand every failure to your `handleError`. */
type MapifestDataApiOptions = ClientOptions & {
  /**
   * What to do with every failure, in place of answering it. It's called once for a call that fails, with the `error`
   * and the whole failure, and must throw or end the process: see {@link HandleError}.
   */
  handleError: HandleError;
};
type ApiRequestInit = Omit<RequestInit, 'body'> & {
  body?: RequestInit['body'] | Record<string, unknown>;
};
/**
 * The web servers an export can set itself up for, which `exportMapplication` takes as `webServerConfig`: `apache`
 * puts an `.htaccess` at the top of the export, and `netlify` and `cloudflare` (Cloudflare Pages) a `_headers` file.
 * Any other name is refused with 400. Whether you name one or not, the export's `server-config/` folder holds the
 * settings for every web server it knows, nginx and Caddy among them, for you to put in place yourself.
 */
export declare enum InstallableServerConfig {
  APACHE = "apache",
  CLOUDFLARE = "cloudflare",
  NETLIFY = "netlify"
}
/**
 * The two kinds of build a mapplication can have running, a publish and an export: what {@link buildInProgressOf}
 * answers.
 */
export declare enum BuildKind {
  PUBLISH = "publish",
  EXPORT = "export"
}
/**
 * Which build of the mapplication was already running, when that's why a publish or an export was refused with 409.
 * `undefined` for any other failure, the other 409s included (an address another app holds, or the limit on published
 * apps), so it tells you this 409 is one a person can choose to go past with `force: true`.
 */
export declare const buildInProgressOf: ({ body }: ApiFailure) => BuildKind | undefined;
/**
 * The two kinds of file you can upload for a mapplication's `media`, or a place's: an image or a recording. There's
 * no video upload: the API refuses one, though a video already in a document still plays.
 */
export declare enum MediaUploadKind {
  IMAGE = "image",
  AUDIO = "audio"
}
/**
 * How far {@link MapifestApi.uploadMedia} has got, for a progress indicator: `uploading` while the file is sent, then
 * `processing` while it's converted. A long recording spends nearly all its time processing, and an image hardly any,
 * so one spinner for the whole call hides what you're waiting for.
 */
export declare enum MediaUploadPhase {
  UPLOADING = "uploading",
  PROCESSING = "processing"
}
declare const createPublicClient: (options: ClientOptions) => {
  /**
   * Call an operation of the API that has no method here. `path` is relative to `baseUrl`, such as
   * `'mapplication'`, and goes as written, so encode any value you put in it yourself. A plain object as `body` is
   * sent as JSON; give any other body its own `Content-Type`. `T` is what you expect `data` to be, which nothing
   * checks.
   *
   * A path that would leave `baseUrl`, with a leading slash, another address or `..` that climbs out of it, isn't
   * sent: it answers a failure with `status: 0`.
   */
  request: <T>(path: string, init: ApiRequestInit) => Promise<ApiResponse<T>>;
  /**
   * The account the session belongs to, as `user`, with the API token's `scopes` on a session from one. It answers
   * 401 when there's no session or it has expired, so it also tells you whether a session you stored still works.
   */
  getProfile: () => Promise<ApiResponse<UserProfileResponse>>;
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
  exchangeApiToken: (apiToken: string) => Promise<ApiResponse<LoginResponse>>;
  /** The session in use, if any: store it to go on with the same session in a later run. */
  getToken: () => string | undefined;
  /** Use a session you have from elsewhere, such as one you stored, or `undefined` to drop the session. */
  setToken: (next: string | undefined) => void;
  /**
   * A summary of each mapplication you own, with its state, such as whether it's published and whether a publish or
   * an export is running: see {@link MapplicationSummaryResponse}. {@link getMapplication} answers the whole
   * document.
   */
  listMapplications: () => Promise<ApiResponse<ListMapplicationsResponse>>;
  /**
   * Every app others have shared with you: all those of an account that has added you as a co-admin, and each app that
   * has added you itself, summarised as {@link listMapplications} summarises your own. You may work on each as its
   * owner does, but for changing who its co-admins are. An app that names you in its `adminIds` alone isn't listed.
   */
  listSharedMapplications: () => Promise<ApiResponse<ListMapplicationsResponse>>;
  /**
   * A mapplication you own or are a co-admin of: its whole document as `mapplication`, and its state beside it, such
   * as `published`, `publishInProgress` and `exportInProgress`.
   */
  getMapplication: (id: string) => Promise<ApiResponse<MapplicationResponse>>;
  /**
   * Delete the mapplication and everything it has, for good. A published one is refused with 400, so unpublish it
   * first, and one being published with 409. When anything can't be deleted, the answer is 500 and the mapplication
   * is kept, for you to delete again.
   */
  deleteMapplication: (id: string) => Promise<ApiResponse<DeleteMapplicationResponse>>;
  /**
   * Publish the mapplication, as it was last saved, at the address its `desiredSlug` names on mapifest.app, which
   * must be set first. It answers 202 at once, and the build goes on: {@link awaitPublish} waits for it.
   *
   * While a build of the mapplication is running, a publish answers 409, and {@link buildInProgressOf} says which.
   * `force: true` publishes all the same: use it when a person has been told a build is running and chose to go on,
   * or when `publishInProgress` stays `true` after its build is gone. It doesn't stop the running build, and two
   * builds at once can leave the live app a mix of both until the next publish. A forced publish can still be
   * refused for another reason, such as a 429 once the day's publishes are used up, and the flag comes down even
   * then.
   */
  publishMapplication: (id: string, { force }?: {
    force?: boolean;
  }) => Promise<ApiResponse<PublishMapplicationResponse>>;
  /**
   * Wait while a publish of the mapplication runs, and answer the mapplication as {@link getMapplication} does,
   * published at `{slug}.mapifest.app`. A publish that failed answers why as `error`, and so does a mapplication
   * that isn't published. It answers at once when no publish is running, going by the last one. `signal` stops the
   * wait, not the publish, and answers `error: 'Wait cancelled'`.
   *
   * The address takes a little longer: for about a minute, a new one can still answer 404, even after it has first
   * worked, and one already in use can show the previous version for a moment.
   *
   * A failed check is tried again: the wait gives up after five failures in a row, answering the last, or after 16
   * minutes, answering `error: 'Publish timed out'`. By then the build is gone without clearing
   * `publishInProgress`, so publish again with `force: true`.
   */
  awaitPublish: (id: string, { signal }?: {
    signal?: AbortSignal;
  }) => Promise<ApiResponse<Published<MapplicationResponse>>>;
  /**
   * Take the published mapplication offline: its site is deleted, its address is free at once for anyone to publish
   * at, and its visitor statistics are deleted. The mapplication itself is kept, and publishing it again brings it
   * back. One that isn't published is refused with 400, and one being published with 409.
   */
  unpublishMapplication: (id: string) => Promise<ApiResponse<UnpublishMapplicationResponse>>;
  /**
   * Build the mapplication, as it was last saved, for you to host at its `exportBaseUrl`, which must be set first.
   * An export takes the map inside the border, `map.bounds`, so a mapplication without one is refused with 400.
   * It answers 202 at once, and the build goes on: {@link awaitExport} waits for it, and answers where to download
   * the export. An export counts as one of the day's publishes.
   *
   * `webServerConfig` names the web servers to set the export up for: see {@link InstallableServerConfig}. `force`
   * is as {@link publishMapplication}'s, except that a `webServerConfig` that's refused is answered first, leaving
   * every flag as it was.
   */
  exportMapplication: (id: string, { force, webServerConfig }?: {
    force?: boolean;
    webServerConfig?: string[];
  }) => Promise<ApiResponse<ExportMapplicationResponse>>;
  /**
   * Wait while an export of the mapplication runs, and answer the mapplication as {@link getMapplication} does, with
   * the export as `lastExport`: download it from `lastExport.url`, which works for a day. An export that failed
   * answers why as `error`, and so does a mapplication that has never been exported. `signal`, and how long it
   * waits, are as {@link awaitPublish}'s.
   */
  awaitExport: (id: string, { signal }?: {
    signal?: AbortSignal;
  }) => Promise<ApiResponse<WithExport<MapplicationResponse>>>;
  /**
   * How much storage the mapplication takes, in bytes: as saved, its document and media, and as published. See
   * {@link StorageStatsResponse}.
   */
  getStorageStats: (id: string) => Promise<ApiResponse<StorageStatsResponse>>;
  /**
   * Today's publishes of your own mapplications, an export counting as one: how many your plan gives, how many are
   * left, and when the count starts again. See {@link BuildQuotaResponse}. Publishing a mapplication of someone
   * else's spends its owner's, which this doesn't show.
   */
  getBuildQuota: () => Promise<ApiResponse<BuildQuotaResponse>>;
  /**
   * Create a mapplication of yours as a copy of mapplication `id`, with its own copy of every file the original uses,
   * so it keeps working whatever becomes of the original. The copy is never published. `name` is the copy's name;
   * left out, it's the original's with ` (Clone)` after it. The other options choose what the copy starts with, in
   * place of what it would: its languages, its directions, the view its map opens with, what the map shows, and
   * whether it's listed and collects statistics. See {@link CloneMapplicationOptions}.
   *
   * One of yours is copied as last saved, with its settings and its `adminIds`. One you're a co-admin of, whether its
   * `adminIds` include you or its owner made you one of that mapplication or of all of theirs
   * ({@link listSharedMapplications}), is copied as last saved too, but starts afresh: no co-admins but you, no
   * export address, not listed, statistics on. Anyone else's must be listed and published, and is copied as
   * published, starting afresh too. No copy keeps the co-admins added on the original's Info tab in admin.
   *
   * A copy counts against your plan's daily limits: 429 once today's are used up, and 403 when your plan can't take
   * this copy at all, with more places or routes than it allows in an app or more files than it takes in a day. It's
   * all or nothing: a 503 means nothing was created, and what it counted is given back unless it ran out of time. A
   * 422 means the original can't be copied, because it no longer passes validation or is larger than a copy may be.
   */
  cloneMapplication: (id: string, options?: CloneMapplicationOptions) => Promise<ApiResponse<MapplicationResponse>>;
  /**
   * Create a mapplication of yours from a `name`, a `title` and whatever else you want to set. The defaults fill in
   * the rest, with the language and the time zone of your account: an account without a time zone has to send a
   * `timezone` too. It asks {@link newMapplicationId} for an id and creates the mapplication with it.
   *
   * When the answer is lost, as with `status: 0`, the mapplication may have been created all the same: look for it
   * with {@link listMapplications} before you try again. To know its id beforehand, take the two steps yourself, with
   * {@link newMapplicationId} and {@link saveMapplication}.
   */
  createMapplication: (mapplication: NewMapplication) => Promise<ApiResponse<SaveMapplicationResponse>>;
  /**
   * Change a mapplication: open it, hand its document to `change`, and save what `change` answers, which is the whole
   * document as you want it. `change` may be `async`, and what it throws reaches you, with nothing saved.
   *
   * If someone saves the mapplication in the meantime, the save is refused with 409, storing nothing: call this
   * again, and `change` gets the document as it is by then. A document stored at an older schema version is migrated
   * first, and one that can't be migrated is left as it is, with the reason in `error`.
   */
  updateMapplication: (id: string, change: (mapplication: WireMapplication) => Promise<WireMapplication> | WireMapplication) => Promise<ApiResponse<SaveMapplicationResponse>>;
  /**
   * Open a mapplication for editing: the answer is its document, with `updated`, which your save sends back as
   * `expectedUpdated`. Opening holds nothing, so anyone with access may have it open at once. A document stored at
   * an older schema version comes back migrated and not yet saved, or as stored if it can't be migrated, and
   * `migration` says which and why: see {@link OpenForEditingResponse}. {@link updateMapplication} opens and saves
   * in one call.
   */
  openForEditing: (id: string) => Promise<ApiResponse<OpenForEditingResponse>>;
  /**
   * The document a new mapplication starts from, with the defaults filled in, for a form to show or a document to
   * build on. {@link createMapplication} doesn't need it, since the defaults fill in what you leave out. It isn't
   * whole: see {@link DefaultMapplicationResponse}.
   */
  getDefaultMapplication: () => Promise<ApiResponse<DefaultMapplicationResponse>>;
  /**
   * The id to create a new mapplication with: see {@link saveMapplication}. It's issued to you alone, and doesn't
   * expire.
   */
  newMapplicationId: () => Promise<ApiResponse<NewMapplicationIdResponse>>;
  /**
   * Check a document against the rules a save holds it to, and store nothing. A valid one answers the document
   * with its defaults filled in, and one that isn't is refused with 400 and `validationErrors`, what's wrong by
   * field. A save also checks what this doesn't: the id, and the limits of the owner's plan.
   *
   * With `flat: false` the errors come nested in the shape of the document instead, which
   * `ApiFailure.validationErrors` doesn't take: read them from the refusal's `body`.
   */
  validateMapplication: (mapplication: unknown, flat?: boolean) => Promise<ApiResponse<ValidateMapplicationResponse>>;
  /**
   * Create a mapplication (`isNew: true`), or save one, replacing its whole document: a field you leave out isn't
   * kept from what was stored but takes its default, so start from the `mapplication` you opened or read, and send
   * it back whole. Only the five settings, `adminIds`, `listed`, `desiredSlug`, `exportBaseUrl` and
   * `analyticsEnabled`, stay as they were when you leave them out.
   *
   * A create takes an id from {@link newMapplicationId} and no other: one you made up, one issued to someone else,
   * and the placeholder in {@link getDefaultMapplication}'s answer are all refused with 400. Because you know the id
   * before the create, a create whose answer you lost is safe to check: read the mapplication by that id, or send
   * the create again, which answers 409 once the first created it.
   *
   * `expectedUpdated` keeps a save from writing over one you never saw. Pass the `updated` that your last open,
   * read or save answered, and the save is refused with 409, storing nothing, if anyone has saved the mapplication
   * since. Only a save changes `updated`, so a publish or an export in between doesn't count. Left out, nothing is
   * compared.
   */
  saveMapplication: (mapplication: unknown, isNew: boolean, { expectedUpdated }?: {
    expectedUpdated?: string;
  }) => Promise<ApiResponse<SaveMapplicationResponse>>;
  /**
   * Upload an image of up to about 4.5 MB in one call, which answers once it's processed: fitted into `resizeWidth`
   * × `resizeHeight` pixels, 1920 × 1920 when left out, and converted to WebP, with smaller copies for narrower
   * screens. Add `kind: MediaKind.IMAGE` to the answer and it's a media item, to save in the document within a day.
   * `fileName` stores the image under that name, with `.webp` in place of its extension. A larger image goes through
   * {@link uploadMedia}, which takes up to 10 MB.
   */
  uploadImage: (mapplicationId: string, file: Blob, imageOptions?: ImageUploadOptions, fileName?: string) => Promise<ApiResponse<ImageUploadResponse>>;
  /**
   * Upload a recording of up to about 4.5 MB in one call, which answers once it's converted to one Opus file in
   * WebM, at `bitrate` kbps, 96 when left out: see {@link AudioUploadResponse}, and save it in the document within a
   * day. The file must be sent with its own `audio/*` type: any other is refused with 400, and so is a `Blob` made
   * without one. `fileName` stores it under that name, with `.webm` in place of its extension. A longer recording
   * goes through {@link uploadMedia}, which takes up to 500 MB.
   */
  uploadAudio: (mapplicationId: string, file: Blob, audioOptions?: AudioUploadOptions, fileName?: string) => Promise<ApiResponse<AudioUploadResponse>>;
  /**
   * Upload the mapplication's icon, fitted into 512 × 512 pixels and converted as {@link uploadImage} converts an
   * image, and answer its address, to put in the document as `pwa.icon`.
   */
  uploadAppIcon: (mapplicationId: string, file: Blob) => Promise<ApiResponse<string>>;
  /**
   * Ask for the address to upload a recording of up to 500 MB to, the first step {@link uploadMedia} takes for you.
   * Give the file's length in bytes as `size`: the answer's `presignedUrl` takes exactly that many, within
   * `expiresIn` seconds, for {@link uploadToPresignedUrl} to send, and {@link awaitMediaUpload} waits for its
   * `uploadId`. Each address counts against the mapplication's owner's daily limits as it's issued, whether or not
   * a file is sent to it.
   */
  getAudioPresignedUrl: (mapplicationId: string, audioOptions: AudioUploadOptions & PresignOptions, fileName?: string) => Promise<ApiResponse<PresignedUploadResponse>>;
  /**
   * Ask for the address to upload an image of up to 10 MB to, the first step {@link uploadMedia} takes for you. Give
   * the file's length in bytes as `size`: the answer's `presignedUrl` takes exactly that many, within `expiresIn`
   * seconds, for {@link uploadToPresignedUrl} to send, and {@link awaitMediaUpload} waits for its `uploadId`. Each
   * address counts against the mapplication's owner's daily limits as it's issued, whether or not a file is sent
   * to it.
   */
  getImagePresignedUrl: (mapplicationId: string, imageOptions: Pick<UploadMediaOptions, 'resizeWidth' | 'resizeHeight' | 'noConvert' | 'fileName'> & PresignOptions) => Promise<ApiResponse<PresignedUploadResponse>>;
  /**
   * Send a file to the address {@link getImagePresignedUrl} or {@link getAudioPresignedUrl} answered, and answer
   * whether it arrived: `false` when it was refused, failed or was cancelled with `signal`. The file must be exactly
   * the `size` the address was asked for. A `fetch` you gave the client sends it too, so that `fetch` mustn't add an
   * `Authorization` header: the address refuses a request that has one.
   */
  uploadToPresignedUrl: (presignedUrl: string, file: Blob, signal?: AbortSignal) => Promise<boolean>;
  /**
   * How an upload or a narration is getting on, by the `uploadId` that started it: `processing`, then `complete`
   * with what to put in the document, or `error` with a `message` saying why. An upload whose file never arrived
   * reads `processing` too. {@link awaitMediaUpload} asks for you until it's done.
   */
  getUploadStatus: (mapplicationId: string, uploadId: string) => Promise<ApiResponse<UploadStatusResponse>>;
  /**
   * The first half of {@link uploadMedia}: send the file, and answer the `uploadId` that {@link awaitMediaUpload}
   * waits for. Send the next file while you wait for the last one, and the two are processed at once.
   */
  startMediaUpload: (mapplicationId: string, kind: MediaUploadKind, file: Blob, uploadOptions?: UploadMediaOptions) => Promise<ApiResponse<{
    uploadId: string;
  }>>;
  /**
   * The second half of {@link uploadMedia}: wait while the upload with this `uploadId` is processed, and answer the
   * media item, ready to put in the document. It waits for a narration {@link generateSpeech} started as well, as
   * `MediaUploadKind.AUDIO`. A file that can't be processed answers why as its `error`. A failed check is tried
   * again: the wait gives up after five failures in a row, answering the last, or after 16 minutes, answering
   * `error: 'Processing timed out'`.
   */
  awaitMediaUpload: (mapplicationId: string, kind: MediaUploadKind, uploadId: string, waitOptions?: Pick<UploadMediaOptions, 'onPhase' | 'signal'>) => Promise<ApiResponse<UploadedMedia>>;
  /**
   * Upload an image of up to 10 MB or a recording of up to 500 MB, and answer once it's processed, with a media item
   * ready to put in a document's `media`, or a place's. Save the document within a day: an upload no save names
   * isn't kept. It takes the two steps of {@link startMediaUpload} and {@link awaitMediaUpload}, which you can take
   * yourself to send the next file while the last is processed.
   */
  uploadMedia: (mapplicationId: string, kind: MediaUploadKind, file: Blob, uploadOptions?: UploadMediaOptions) => Promise<ApiResponse<UploadedMedia>>;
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
  generateSpeech: (mapplicationId: string, body: GenerateSpeechBody, { signal }?: {
    signal?: AbortSignal;
  }) => Promise<ApiResponse<GenerateSpeechResponse>>;
  /** The 50 newest messages to your account, newest first: what Mapifest sends you, such as news of your plan. */
  listMessages: () => Promise<ApiResponse<MapifestMessage[]>>;
  /** One message to your account, by its `messageId`. */
  getMessage: (id: string) => Promise<ApiResponse<MapifestMessage>>;
  /** Mark a message to your account read, and answer it as marked. */
  markMessageRead: (id: string) => Promise<ApiResponse<MapifestMessage>>;
  /** Mark a message to your account unread again, and answer it as marked. */
  markMessageUnread: (id: string) => Promise<ApiResponse<MapifestMessage>>;
  /**
   * Delete a message to your account, and answer it as it was. Only one you sent may be deleted: one Mapifest sent
   * you is refused with 403.
   */
  deleteMessage: (id: string) => Promise<ApiResponse<MapifestMessage>>;
};
type PublicClient = ReturnType<typeof createPublicClient>;
/**
 * The client {@link createMapifestApi} creates, with every method, or the ones the scopes you name allow: `MapifestApi`
 * and `MapifestApi<'READ'>`. A client with more scopes can be used where one with fewer is asked for.
 */
type MapifestApi<Scopes extends Scope = Scope> = Pick<PublicClient, MethodsFor<Scopes, keyof PublicClient>>;
/**
 * The client {@link createMapifestApi} creates when it's given a `handleError`: {@link MapifestApi}, but each method
 * that calls the API answers its data alone.
 */
type MapifestDataApi<Scopes extends Scope = Scope> = Pick<DataMethods<PublicClient>, MethodsFor<Scopes, keyof PublicClient>>;
/** A method that answers its data alone, where the client's own answers an `ApiResponse`. */
type DataMethod<Client, Method extends keyof Client> = Method extends 'request' ? <T>(path: string, init: ApiRequestInit) => Promise<T> : Client[Method] extends ((...args: infer Args) => Promise<ApiResponse<infer Data>>) ? (...args: Args) => Promise<Data> : Client[Method];
/** `Client`, but each method that calls the API answers its data alone. */
type DataMethods<Client> = { [Method in keyof Client]: DataMethod<Client, Method>; };
/**
 * A client for the Mapifest v0 API whose methods answer their data alone. Every failure goes to `options.handleError`,
 * which throws or ends the process, so there's nothing to check after a call:
 *
 * ```ts
 * const api = createMapifestApi({
 *   baseUrl: 'https://api.mapifest.com/v0',
 *   handleError: (error) => {
 *     throw new Error(error)
 *   },
 * })
 * const apps = await api.listMapplications()
 * ```
 *
 * The methods are the same as without one, and so are the scopes you can name, such as
 * `createMapifestApi<'READ' | 'WRITE'>`.
 */
export declare function createMapifestApi<Scopes extends Scope = Scope>(options: MapifestDataApiOptions): MapifestDataApi<Scopes>;
/**
 * A client for the Mapifest v0 API, with a method for each operation of its public reference.
 *
 * Every method that calls the API answers an `ApiResponse`, and doesn't throw when the API refuses the call or never
 * answers it. This function itself throws a `TypeError` when `options.baseUrl` isn't an absolute http or https address.
 *
 * Name your API token's scopes, as in `createMapifestApi<'READ' | 'WRITE'>`, and TypeScript offers only the methods
 * they allow. They change the client's type and nothing else: what a session may do is up to its token.
 */
export declare function createMapifestApi<Scopes extends Scope = Scope>(options: MapifestApiOptions): MapifestApi<Scopes>;
export { AnalyticsEventApplication, type ApiFailure, type ApiResponse, type ApiSuccess, ApiTokenScope, type AudioUploadMeta, type AudioUploadOptions, type AudioUploadResponse, type BuildQuotaResponse, type CloneMapplicationOptions, type CloneMapplicationResponse, type DefaultMapplicationResponse, type DeleteMapplicationResponse, type ExportMapplicationResponse, type FetchLike, type FlatValidationErrors, type GenerateSpeechBody, type GenerateSpeechResponse, type GetMapplicationResponse, type HandleError, type ImageUploadOptions, type ImageUploadResponse, InstallAnswer, type ListMapplicationsResponse, type LoginResponse, type MapifestApi, type MapifestApiOptions, type MapifestDataApi, type MapifestDataApiOptions, type MapifestMessage, MapifestMessageKind, type MapplicationMigration, type MapplicationRecord, type MapplicationResponse, type MapplicationSummary, type MapplicationSummaryResponse, MediaKind, type MediaSourceResponse, MigrationOutcome, type NewMapplication, type NewMapplicationIdResponse, OfflineLevel, type OpenForEditingResponse, PlaceKind, PlaceShapeKind, type PresignOptions, type PresignedUploadResponse, type PublishMapplicationResponse, ReceiverKind, type ResponseMeta, RoutePointKind, RoutingMode, RoutingProvider, type SaveMapplicationResponse, type StorageStatsResponse, StrokeStyle, StyleCategory, TimeTableEntryKind, type UnpublishMapplicationResponse, type UploadMediaOptions, type UploadStatusResponse, type UploadedMedia, type User, type UserProfileResponse, type ValidateMapplicationResponse, Weekday, type WireMapplication, createMapifestApi as default };