# `@mapifest/sdk`

A typed client for the Mapifest v0 API. With it and an API token, a script can do what the API's reference
documents: make and change mapplications, upload their photos and recordings, and publish and export them.

```sh
npm install @mapifest/sdk
```

```ts
import { createMapifestApi } from '@mapifest/sdk'

const api = createMapifestApi({ baseUrl: 'https://api.mapifest.com/v0' })

// Your API token, kept out of the code: here, in an environment variable.
const session = await api.exchangeApiToken(process.env.MAPIFEST_API_TOKEN!)
if (!session.ok) throw new Error(`${session.status}: ${session.error}`)

// A summary of each of your mapplications. getMapplication(id) answers the whole document.
const apps = await api.listMapplications()
if (apps.ok) for (const { id, mapplication } of apps.data) console.log(id, mapplication.title)
```

For convenience, the examples below use `api` for a client with a session, made as this one is, and a few other
names for what your own script would have by then: `id` for a mapplication's id, `draft` for a document you're
editing, `file` for a file to upload, and so on.

## Nothing throws

Every method that calls the API answers an `ApiResponse<T>`. Check `ok`, and TypeScript, with its `strict` option on,
narrows the rest:

```ts
const result = await api.getMapplication(id)
if (!result.ok) {
  console.error(result.status, result.error) // 404 Mapplication not found
  return
}
console.log(result.data.mapplication.title)
```

A refusal is an answer, not an exception, because its status is what you act on: 401 means there's no session or
it has expired, 403 that the session may not do this, 409 that something got there first, and 400 that what you
sent is wrong. A call that got no answer from the API, because the network failed, say, answers too, with
`status: 0`.

The one thing that throws is `createMapifestApi` itself, with a `TypeError`, when `baseUrl` isn't an absolute http
or https address: see [`baseUrl` includes the version](#baseurl-includes-the-version).

A document the API refuses comes with `validationErrors`, what's wrong with it by field. `validateMapplication`
checks one without saving it:

```ts
const check = await api.validateMapplication(draft)
if (!check.ok) console.error(check.validationErrors)
// { timezone: ['Invalid input: expected string, received undefined'] }
```

Anything else in a refusal is under `body`, parsed but untyped.

## Signing in

Make an API token in [Mapifest's admin](https://admin.mapifest.com/): on your Profile, under API tokens, press New
token. Each token has a name, a lifetime of up to a year, and scopes, which say what it may do. API tokens come with
the Pro, Organisation, Region and Enterprise plans. Admin shows a token once, so keep it as you would a password,
out of your code.

`exchangeApiToken` trades the API token for a session, which the client keeps and sends with every call. A session
lasts an hour, and nothing renews it: when the API answers 401, exchange the token again. To go on with a session in
a later run, store it. Here `readStoredToken` and `writeStoredToken` stand for wherever your script keeps it:

```ts
import { createMapifestApi } from '@mapifest/sdk'

const api = createMapifestApi({ baseUrl })
api.setToken(await readStoredToken())
if (!(await api.getProfile()).ok) await api.exchangeApiToken(apiToken)
await writeStoredToken(api.getToken())
```

A session is a credential too: anyone who has it can act as you until it expires. Your API token itself isn't a
session, and the API refuses it as one, so always exchange it first.

After 50 failed exchanges from one address within an hour, the API refuses every exchange from it, with 429, until
the next hour begins. A script whose exchange keeps failing should stop and say so, rather than try again.

### Scopes

| Scope | Allows |
| --- | --- |
| `READ` | every GET, and `validateMapplication`, which stores nothing |
| `WRITE` | everything else but publishing: making, saving, cloning and deleting mapplications, uploading media, and managing messages. Includes `READ` |
| `PUBLISH` | publishing, unpublishing and exporting. Includes `READ` |
| `ADMIN_UI` | signing into admin with the session, for automated tests there. Includes the three above |
| `ADMIN` | keeping a Mapifest administrator's role in the session. Only an administrator can grant it |

A call the scopes don't cover is refused with 403, naming the scope it lacks. Deleting a published mapplication takes
`WRITE` and `PUBLISH`, since it has to be unpublished first.

A session from an API token can't list, make or revoke tokens, so a leaked token can't make more. If one leaks,
revoke it on your Profile: it no longer exchanges, though a session already made from it lasts out its hour.

## `baseUrl` includes the version

Pass the API's address with its version, `https://api.mapifest.com/v0`, with or without a trailing slash. The client
doesn't check the version: without it, every call goes to the wrong address.

`createMapifestApi` checks `baseUrl` as it makes the client, and throws a `TypeError` naming it when it isn't an
absolute http or https address, such as a path on its own (`/api/v0`).

## Uploading photos and recordings

`uploadMedia` uploads an image of up to 10 MB or a recording of up to 500 MB, a megabyte being 1024² bytes, and
answers once it's processed, with a media item ready to put in a document:

```ts
import { MediaUploadKind } from '@mapifest/sdk'

const item = await api.uploadMedia(mapplicationId, MediaUploadKind.AUDIO, file, {
  onPhase: (phase) => console.log(phase), // 'uploading', then 'processing'
  signal: controller.signal,
})
if (item.ok) draft.media.push(item.data)
```

Save the document within a day of the upload: an upload no save names isn't kept.

`uploadImage` and `uploadAudio` send a smaller file, of up to about 4.5 MB, in one call. An image's answer is a media
item once you add its `kind`. A recording's answer has its details, such as `duration`, in `meta`, and the item takes
them as fields of its own:

```ts
import { MediaKind } from '@mapifest/sdk'

const photo = await api.uploadImage(mapplicationId, file)
if (photo.ok) draft.media.push({ ...photo.data, kind: MediaKind.IMAGE })

const recording = await api.uploadAudio(mapplicationId, file)
if (recording.ok) {
  const { sources, meta } = recording.data
  draft.media.push({ ...meta, sources, kind: MediaKind.AUDIO })
}
```

`uploadMedia` takes two steps, which you can also take yourself: `startMediaUpload` sends the file and answers its
`uploadId`, and `awaitMediaUpload` waits while it's processed. Send the next file while you wait for the last, and
the two are processed at once. Both `uploadMedia` and `startMediaUpload` declare the file's size for you, and the
address the file goes to takes exactly that many bytes. Called on their own, `getImagePresignedUrl` and
`getAudioPresignedUrl` take the size as `size`, and `uploadToPresignedUrl` sends the file to the address they
answer, answering `true` or `false`. A file over the limit is refused when you ask for the address, with 413.

Cancelling with `signal` stops an upload while its file is being sent. Once it's sent, cancelling only stops the
wait: the file is processed all the same, and there's nothing to undo. Either way, the call answers
`error: 'Upload cancelled'`.

While it waits, a failed check on the upload is tried again: the wait gives up after five failures in a row,
answering the last, or after 16 minutes, answering `error: 'Processing timed out'`. A file that can't be processed
answers the API's reason as its `error`, with `status: 0`.

`noConvert`, which keeps a file as uploaded, is for Mapifest administrators: from any other account the upload is
refused with 403, so leave it out. There's no video upload: the API refuses one, though a video already in a
mapplication still plays.

## Making a mapplication

A new mapplication starts from the defaults, with an id the API issues:

```ts
const [defaults, issued] = await Promise.all([api.getDefaultMapplication(), api.newMapplicationId()])
if (!defaults.ok || !issued.ok) return
const created = await api.saveMapplication(
  {
    ...defaults.data.mapplication,
    id: issued.data.id,
    name: 'my-app',
    title: 'My App',
    timezone: 'Europe/Helsinki',
  },
  true // isNew: create it
)
```

The defaults have no `name` or `title`, and a `timezone` only when your account has one, and a save needs all
three. A create takes an id from `newMapplicationId` and no other: one you made up, one issued to someone else, and
the defaults' placeholder are all refused with 400. An issued id is good for at least a day, and knowing it before the
create makes a create whose answer you lost safe to check: read the mapplication by that id, or send the create
again, which answers 409 once the first was made.

A save replaces the whole document: a field you leave out isn't kept from what was stored, but takes its default.
So start from what `openForEditing` or `getMapplication` answered, change it, and send it all back.

**To be told when a save would write over one you never saw**, pass the `updated` of the last answer you read as
`expectedUpdated`. Anyone with access may open a mapplication at any time, and opening holds nothing, so this is the
only protection there is:

```ts
const opened = await api.openForEditing(id)
if (!opened.ok) return
const saved = await api.saveMapplication(edited, false, { expectedUpdated: opened.data.updated })
if (!saved.ok && saved.status === 409) {
  // Someone saved first, and yours wasn't stored. Open it again before you decide what to do.
}
```

Each save answers a new `updated`, which is the one to send next. Only a save changes it, so a publish or an export
in between doesn't refuse your next save. Left out, nothing is compared.

## Publishing and exporting

`publishMapplication(id)` and `exportMapplication(id)` answer 202 at once, and the build goes on. Read
`getMapplication(id)` until `publishInProgress` or `exportInProgress` is `false`: `publishError` says why a publish
failed, and `lastExport.url` is where to download an export, for a day. An export that fails leaves `lastExport` as it
was, so if it's the same as before, export again. An export is built for the mapplication's `exportBaseUrl`, and counts
as one of the day's publishes.

One build of a mapplication runs at a time. While one is running, a publish or an export answers 409, and
`buildInProgressOf` says which build it is. It's `undefined` for the other 409s, such as an address another app
holds. Here `aPersonSaysGoOn` stands for asking someone whether to go on:

```ts
import { buildInProgressOf } from '@mapifest/sdk'

const started = await api.publishMapplication(id)
if (!started.ok && buildInProgressOf(started) && (await aPersonSaysGoOn())) {
  await api.publishMapplication(id, { force: true })
}
```

`force: true` is for a person who was told a build is running and chose to go on, and for a build's flag that stays
up after the build is gone, since no timer takes one down. It doesn't stop the running build, and two builds at once
can leave the live app a mix of both until the next publish. A forced publish can still be refused for
another reason, such as a 429 once the day's publishes are used up, and the flag comes down even then.

## Starting from another mapplication

`cloneMapplication(id, { name })` makes a new mapplication of yours, with its own copy of every file the original
uses, so the copy keeps working whatever becomes of the original:

```ts
const clone = await api.cloneMapplication(sourceId, { name: 'My City Tour' })
if (clone.ok) console.log(clone.data.id) // the new mapplication's id
```

One of yours, or one whose `adminIds` include you, is copied as last saved, with its settings and its `adminIds`. One
whose owner made you a co-admin, of that mapplication or of all of theirs, is copied as last saved too, but starts as a
new app would: no co-admins but you, no export address, not listed, statistics off. Anyone else's must be listed and
published, and is copied as published, starting as a new app would too. No copy keeps the co-admins added on the
original's Info tab in admin.

A copy is never published, and counts against your plan's daily limits: 429 once today's are used up, and 403 when
your plan can't take this copy at all. It's all or nothing: a 503 means nothing was made. A 422 means the original
can't be copied, because it no longer passes validation or is larger than a copy may be: 2,000 files, 256 MiB in one
file or 1 GiB in all.

## Listening to an embedded app (`@mapifest/sdk/embed`)

A published mapplication whose owner is on Pro or a higher plan, shown in an `<iframe>` on your page, tells your page
what its visitors do, such as opening a place, searching or sharing, once your page asks:

```ts
import { connectMapplication } from '@mapifest/sdk/embed'

const frame = document.querySelector<HTMLIFrameElement>('#map')!
const disconnect = connectMapplication(frame, {
  onEvent: (event) => {
    if (event.name === 'map-place-click') console.log('opened', event.data?.placeId, new Date(event.at))
  },
})
```

It goes on asking until the app answers, since the frame may still be loading, and asks again when the frame loads
a new page. It takes messages only from that frame, and from the origin its `src` names, so a frame sandboxed without
`allow-same-origin`, whose origin is opaque, can't connect. Events from before you connected arrive when you do,
`page-load` first, and an event the app's author keeps from embedding pages (`withheldEvents.host` in its document)
never arrives. `event.name` is one of `AnalyticsEventApplication`'s values, and narrows `event.data`; `event.at` is
when the app emitted it.

To see what becomes of each event, add `#debug=true` to the frame's `src`: the frame's own console then says, of each
one, whether it went to your page, until a visitor opens a place, which takes the fragment off the frame's address.

It's for a browser only, and isn't part of `@mapifest/sdk` itself. A native app that shows the mapplication in a
WebView gets the same events without it, with nothing to connect: each event arrives as a JSON string, its `name`,
`data` and `at` with `kind` and `version` beside them, on a channel the app has in place before the page loads. In
React Native, that's the WebView's own messages; on iOS, a `WKScriptMessageHandler` named `mapifest`; on Android, a
JavaScript interface named `MapifestBridge`, with a `postMessage` method; and in Flutter, a `JavaScriptChannel` of
that name.

## Where it runs

Node 18 or later: it uses the `fetch`, `URL`, `Blob` and `AbortSignal` that Node has built in. The API answers no web
page but Mapifest's own, so call it from a server or a script, and keep your API token there, never in a page.

The package is an ES module. A CommonJS project loads it with `await import('@mapifest/sdk')`. `require` loads it only
in Node 22.12 or later, and in version 20 from 20.19.

`request()` calls an operation that has no method here. It sends a plain object as JSON, with its `Content-Type`;
give any other body its own.

`fetch` is yours to supply, for a proxy, an agent or a test. Here `myFetch` is yours:

```ts
import { createMapifestApi } from '@mapifest/sdk'

createMapifestApi({ baseUrl, fetch: myFetch })
```

## Reading the source

The package comes with its source, in TypeScript, in `src/`, so you can see what a method sends and what it makes of
the answer. Start with [`client.ts`](https://github.com/mapifest/sdk-js/blob/main/src/client.ts). The JavaScript in
`dist/` is built from it: before a version is published, its source is built once more and has to come out as that
JavaScript, byte for byte.

It's there to read, not to import: `@mapifest/sdk` and `@mapifest/sdk/embed` are the package's only entries. The types
of a mapplication's document aren't written there, since they're made from the rules the API checks a document by.
They're in `dist/shared.d.ts`, where the source imports them from.

## Versions and problems

[The changelog](https://github.com/mapifest/sdk-js/blob/main/CHANGELOG.md) says what changed in each version, and which
versions can need a change in your code.

Found a problem, or missing something? [Open an issue](https://github.com/mapifest/sdk-js/issues). That repository holds
each published version, its source included, but we develop the package elsewhere, so we can't take pull requests there.
