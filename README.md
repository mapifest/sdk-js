# `@mapifest/sdk`

A typed client for the Mapifest v0 API. With it and an API token, a script can do what the API's reference
documents: create and change mapplications, upload their photos and recordings, and publish and export them.

```sh
npm install @mapifest/sdk
```

```ts
import { createMapifestApi } from '@mapifest/sdk'

const api = createMapifestApi({ baseUrl: 'https://api.mapifest.com/v0' })

// Your API token, kept out of the code: here, in an environment variable.
const { error: tokenError } = await api.exchangeApiToken(process.env.MAPIFEST_API_TOKEN!)
if (tokenError) throw new Error(tokenError)

// A summary of each of your mapplications. getMapplication(id) answers the whole document.
const { data: apps, error } = await api.listMapplications()
if (error) throw new Error(error)

for (const { id, mapplication } of apps) console.log(id, mapplication.title)
```

For convenience, the examples below use `api` for a client with a session, created as this one is, and a few other
names for what your own script would have by then: `id` for a mapplication's id, `draft` for a document you're
editing, `file` for a file to upload, and so on.

## Handle errors

Every method that calls the API answers an `ApiResponse<T>` and doesn't throw. It has either the `data` you asked for
or an `error`, which says what went wrong. Check `error`, and TypeScript, with its `strict` option on, knows which:

```ts
const response = await api.getMapplication(id)
if (response.error) {
  console.error(response.status, response.error) // 404 Mapplication not found
  process.exit(1)
}

const { data: app } = response
console.log(app.mapplication.title)
```

When the `error` is all you want of a failure, take the answer apart at once:

```ts
const { data: app, error } = await api.getMapplication(id)
if (error) throw new Error(error)
console.log(app.mapplication.title)
```

An `error` is never empty. `ok` says the same as a `boolean`: `true` with `data`, `false` with an `error`.

A refusal is an answer, not an exception, because its `status` is what you act on: 401 means there's no session or
it has expired, 403 that the session may not do this, 409 that something got there first, and 400 that what you
sent is wrong. A call that got no answer from the API, because the network failed, say, answers too, with
`status: 0`. `createMapifestApi` itself does throw, a `TypeError`, when `baseUrl` isn't an absolute http or https
address: see [`baseUrl` includes the version](#baseurl-includes-the-version).

A document the API refuses comes with `validationErrors`, what's wrong with it by field. `validateMapplication`
checks one without saving it:

```ts
const response = await api.validateMapplication(draft)
if (response.error) console.error(response.validationErrors)
// { timezone: ['Invalid input: expected string, received undefined'] }
```

Anything else in a refusal is under `body`, parsed but untyped.

### Handle them in one place

To write no check after each call, say once what to do with an error:

```ts
import { createMapifestApi } from '@mapifest/sdk'

const api = createMapifestApi({
  baseUrl,
  handleError: (error) => {
    throw new Error(error)
  },
})

const apps = await api.listMapplications()
const app = await api.getMapplication(id)
```

With a `handleError`, each method answers its data alone. A call that fails hands your function its `error` and, as a
second argument, the whole failure, with the `status` to act on. The function has to throw or end the process, as
`process.exit(1)` does, since a call that failed has nothing to answer, and TypeScript refuses one that returns. It
sees for itself that an arrow function doesn't, but one declared with `function` has to say so, with `never` as its
return type: `function handleError(error: string): never`.

The other examples are for a client without one, so they check each answer.

## Sign in

Create an API token in [Mapifest's admin](https://admin.mapifest.com/): on your Profile, under API tokens, press New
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

const { error: noSession } = await api.getProfile()
if (noSession) {
  const { error } = await api.exchangeApiToken(apiToken)
  if (error) throw new Error(error)
}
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
| `WRITE` | everything else but publishing: creating, saving, cloning and deleting mapplications, uploading media, and managing messages. Includes `READ` |
| `PUBLISH` | publishing, unpublishing and exporting. Includes `READ` |
| `ADMIN_UI` | signing into admin with the session, for automated tests there. Includes the three above |
| `ADMIN` | keeping a Mapifest administrator's role in the session. Only an administrator can grant it |

A call the scopes don't cover is refused with 403, naming the scope it lacks. Deleting a published mapplication takes
`WRITE` and `PUBLISH`, since it has to be unpublished first.

Name your token's scopes when you create the client, and TypeScript offers only the methods they allow:

```ts
import { createMapifestApi } from '@mapifest/sdk'

const api = createMapifestApi<'READ' | 'WRITE'>({ baseUrl })
await api.listMapplications()
// There's no api.publishMapplication here: it needs PUBLISH.
```

That changes the client's type and nothing else: what a session may do is up to its token. A function of your own that
only reads can take a `MapifestApi<'READ'>`, and any client whose scopes include `READ` will do.

A session from an API token can't list, create or revoke tokens, so a leaked token can't create more. If one leaks,
revoke it on your Profile: it no longer exchanges, though a session it was already exchanged for lasts out its hour.
Then look at who is on each mapplication's Info tab, since anyone who was added with the token stays.

## `baseUrl` includes the version

Pass the API's address with its version, `https://api.mapifest.com/v0`, with or without a trailing slash. The client
doesn't check the version: without it, every call goes to the wrong address.

`createMapifestApi` checks `baseUrl` as it creates the client, and throws a `TypeError` naming it when it isn't an
absolute http or https address, such as a path on its own (`/api/v0`).

## Upload photos and recordings

`uploadMedia` uploads an image of up to 10 MB or a recording of up to 500 MB, a megabyte being 1024² bytes, and
answers once it's processed, with a media item ready to put in a document:

```ts
import { MediaUploadKind } from '@mapifest/sdk'

const { data: item, error } = await api.uploadMedia(mapplicationId, MediaUploadKind.AUDIO, file, {
  onPhase: (phase) => console.log(phase), // 'uploading', then 'processing'
  signal: controller.signal,
})
if (error) throw new Error(error)
draft.media.push(item)
```

Save the document within a day of the upload: an upload no save names isn't kept. A save that comes too late for some
answers their addresses as `missingUploads`, so you know which files to upload again.

`uploadImage` and `uploadAudio` send a smaller file, of up to about 4.5 MB, in one call. An image is a media item once
you add its `kind`:

```ts
import { MediaKind } from '@mapifest/sdk'

const { data: image, error } = await api.uploadImage(mapplicationId, file)
if (error) throw new Error(error)
draft.media.push({ ...image, kind: MediaKind.IMAGE })
```

A recording has its details, such as `duration`, in `meta`, and the item takes them as fields of its own:

```ts
import { MediaKind } from '@mapifest/sdk'

const { data: recording, error } = await api.uploadAudio(mapplicationId, file)
if (error) throw new Error(error)
const { sources, meta } = recording
draft.media.push({ ...meta, sources, kind: MediaKind.AUDIO })
```

`uploadMedia` takes two steps, which you can also take yourself: `startMediaUpload` sends the file and answers its
`uploadId`, and `awaitMediaUpload` waits while it's processed. Send the next file while you wait for the last, and
the two are processed at once. Both `uploadMedia` and `startMediaUpload` declare the file's size for you, and the
address the file goes to takes exactly that many bytes. Called on their own, `getImagePresignedUrl` and
`getAudioPresignedUrl` take the size as `size`, and `uploadToPresignedUrl` sends the file to the address they
answer, answering `true` or `false`, with a `handleError` too. A file over the limit is refused when you ask for the
address, with 413.

Cancelling with `signal` stops an upload while its file is being sent. Once it's sent, cancelling only stops the
wait: the file is processed all the same, and there's nothing to undo. Either way, the call answers
`error: 'Upload cancelled'`.

While it waits, a failed check on the upload is tried again: the wait gives up after five failures in a row,
answering the last, or after 16 minutes, answering `error: 'Processing timed out'`. A file that can't be processed
answers the API's reason as its `error`, with `status: 0`.

`noConvert`, which keeps a file as uploaded, is for Mapifest administrators: from any other account the upload is
refused with 403, so leave it out. There's no video upload: the API refuses one, though a video already in a
mapplication still plays.

## Create a mapplication

`createMapplication` takes a `name`, a `title` and anything else you want to set, and answers the new mapplication:

```ts
const { data: app, error } = await api.createMapplication({
  name: 'my-app',
  title: 'My App',
  timezone: 'Europe/Helsinki',
})
if (error) throw new Error(error)
console.log(app.id)
```

The defaults fill in what you leave out, inside `map` and `pwa` too, with your account's language and time zone. An
account without a time zone has to send a `timezone`. `getDefaultMapplication` answers the defaults themselves, for a
form to show or a document to build on.

When the create's answer is lost, as with `status: 0`, the mapplication may have been created all the same, so look
for it with `listMapplications` before you try again. To know its id beforehand, take the two steps yourself:

```ts
const { data: issued, error } = await api.newMapplicationId()
if (error) throw new Error(error)

const response = await api.saveMapplication(
  { id: issued.id, name: 'my-app', title: 'My App', timezone: 'Europe/Helsinki' },
  true // isNew: create it
)
```

Then a create whose answer you lost is safe to check: read the mapplication by that id, or send the create again,
which answers 409 once the first created it. An issued id doesn't expire. A create takes an id from
`newMapplicationId` and no other: one you made up, one issued to someone else, and the defaults' placeholder are all
refused with 400.

### Places, opening hours and programmes

A mapplication's places are in `map.places`. This adds one with a pin, its weekly opening hours and an evening in its
programme, and sets the mapplication's time zone and language:

```ts
import { randomUUID } from 'node:crypto'
import { PlaceKind, TimeTableEntryKind, Weekday } from '@mapifest/sdk'

const { data: app, error } = await api.updateMapplication(id, (mapplication) => ({
  ...mapplication,
  timezone: 'Europe/Helsinki',
  locales: ['en-GB'],
  map: {
    ...mapplication.map,
    places: [
      ...mapplication.map.places,
      {
        id: 'harbour-cafe',
        kind: PlaceKind.POINT,
        title: 'Harbour Café',
        description: 'Fish soup, and **live music** on Saturdays.',
        coordinates: [24.9524, 60.1675], // longitude, latitude
        icon: { url: 'https://static.mapifest.com/marker-icons/v4/phosphor/fork-knife-duotone.svg', size: 48 },
        media: [],
        timeTable: [
          {
            id: randomUUID(),
            kind: TimeTableEntryKind.RECURRING,
            days: [Weekday.FRIDAY, Weekday.SATURDAY, Weekday.SUNDAY],
            opens: '10:00',
            closes: '22:00',
          },
          {
            id: randomUUID(),
            kind: TimeTableEntryKind.DATED,
            title: 'Accordion evening',
            startTime: '2027-07-10T16:30:00Z', // 19:30 in Helsinki
            endTime: '2027-07-10T18:00:00Z', // 21:00
          },
        ],
      },
    ],
  },
}))
if (error) throw new Error(error)
```

- **A position is `[longitude, latitude]`**, the longitude first. The other way round is usually saved too, and puts the
  place somewhere else in the world.
- **A programme's times are in UTC**, with the `Z` at the end. Helsinki is three hours ahead of it in summer and two in
  winter, so 19:30 in July is `16:30:00Z`. The app shows it as 19:30, in the mapplication's `timezone`. An entry needs
  both a start and an end.
- **Weekly hours are local times**, as they are on the door. One that closes before it opens is open past midnight.
- **The place's `id` ends its page's address**, here `/place/harbour-cafe`. It's in lowercase letters, digits and single
  hyphens, or a UUID. Keep it when you change the place, or links to its page stop working. A programme entry's `id` is
  a UUID.
- **The `icon` is an address of ours.** The names to put in it are in the package, in
  [`skills/mapifest/icons.md`](https://github.com/mapifest/sdk-js/blob/main/skills/mapifest/icons.md).
- **The first of `locales` says how times look**, as well as which language the app is in: `en-GB` gives 19:30, and `en`
  07:30 PM.

## Change a mapplication

`updateMapplication` opens a mapplication, hands its document to your function, and saves what the function answers:

```ts
const { data: app, error } = await api.updateMapplication(id, (mapplication) => ({
  ...mapplication,
  title: 'My new title',
}))
if (error) throw new Error(error)
```

Answer the whole document, since a save replaces it: a field you leave out isn't kept from what was stored, but takes
its default. Only the five settings, `adminIds`, `listed`, `desiredSlug`, `exportBaseUrl` and `analyticsEnabled`, stay
as they were when you leave them out. What your function throws, the call throws, and nothing is saved.

A save also deletes the photos and recordings that neither the new version nor the published app uses. No earlier version
is kept, so download any you may want back before you save.

If someone else saves the mapplication in the meantime, yours is refused with 409, and nothing of it is stored. Call
`updateMapplication` again, and your function gets the document as it is by then.

To hold a document for longer, as an editor does, take the two steps yourself. **To be told when a save would write
over one you never saw**, pass the `updated` of the last answer you read as `expectedUpdated`. Anyone with access may
open a mapplication at any time, and opening holds nothing, so this is the only protection there is:

```ts
const { data: opened, error } = await api.openForEditing(id)
if (error) throw new Error(error)

// Here `edited` is opened.mapplication with your changes.
const response = await api.saveMapplication(edited, false, { expectedUpdated: opened.updated })
if (response.status === 409) {
  // Someone saved first, and yours wasn't stored. Open it again before you decide what to do.
}
```

Each save answers a new `updated`, which is the one to send next. Only a save changes it, so a publish or an export
in between doesn't refuse your next save. Left out, nothing is compared.

## Publish and export

A mapplication is published at the address its `desiredSlug` names: `my-app` at `https://my-app.mapifest.app/`. Set it
first, as you create the mapplication or with `updateMapplication`, since a publish without one is refused with 400.
`publishMapplication` answers 202 at once, and the build goes on. `awaitPublish` waits for it:

```ts
const { error: refusal } = await api.publishMapplication(id)
if (refusal) throw new Error(refusal)

const { data: app, error } = await api.awaitPublish(id)
if (error) throw new Error(error) // why the build failed
console.log(`https://${app.slug}.mapifest.app/`)
```

The address takes a little longer: for about a minute, a new one can still answer 404, even after it has first worked,
and one already in use can show the previous version for a moment.

`exportMapplication` and `awaitExport` are the same for an export, which you download from `lastExport.url`, for a day.
An export takes the map inside the border, `map.bounds`, so a mapplication without one is refused. It's built for the
mapplication's `exportBaseUrl`, and counts as one of the day's publishes.

With no build of its kind running, a wait answers at once, by how the last one ended. A mapplication that isn't
published, or has never been exported, has none to go by, and the wait answers an `error`. `signal` stops the wait and
not the build, and the wait then answers `error: 'Wait cancelled'`. As with an upload, a failed check is tried again,
and the wait gives up after five failures in a row, or after 16 minutes.

One build of a mapplication runs at a time. While one is running, a publish or an export answers 409, and
`buildInProgressOf` says which build it is. It's `undefined` for the other 409s, such as an address another app
holds. Here `aPersonSaysGoOn` stands for asking someone whether to go on:

```ts
import { buildInProgressOf } from '@mapifest/sdk'

const response = await api.publishMapplication(id)
if (response.error && buildInProgressOf(response) && (await aPersonSaysGoOn())) {
  await api.publishMapplication(id, { force: true })
}
```

`force: true` is for a person who was told a build is running and chose to go on, and for a build's flag that stays
up after the build is gone, since no timer takes one down. It doesn't stop the running build, and two builds at once
can leave the live app a mix of both until the next publish. A forced publish can still be refused for
another reason, such as a 429 once the day's publishes are used up, and the flag comes down even then.

## Start from another mapplication

`cloneMapplication(id, { name })` creates a mapplication of yours as a copy of another, with its own copy of every
file the original uses, so it keeps working whatever becomes of the original:

```ts
const { data: copy, error } = await api.cloneMapplication(sourceId, { name: 'My City Tour' })
if (error) throw new Error(error)
console.log(copy.id) // the new mapplication's id
```

Beside the name you can choose what the copy starts with: its languages (`locales`), its directions (`routing`), the
view its map opens with and what the map shows (`map`), and whether it's `listed` and collects statistics
(`analyticsEnabled`). What you leave out isn't touched, so this changes the view and turns 3D buildings off, and nothing
else:

```ts
await api.cloneMapplication(sourceId, {
  name: 'My City Tour',
  map: { center: [24.9384, 60.1699], initialZoom: 13, display: { buildings3d: false } },
})
```

One of yours is copied as last saved, with its settings and its `adminIds`. One you're a co-admin of, whether its
`adminIds` include you or its owner made you one of that mapplication or of all of theirs, is copied as last saved too,
but starts afresh: no co-admins but you, no export address, not listed, statistics on. Anyone else's must be listed and
published, and is copied as published, starting afresh too. No copy keeps the co-admins added on the original's Info tab
in admin.

A copy is never published, and counts against your plan's daily limits: 429 once today's are used up, and 403 when
your plan can't take this copy at all. It's all or nothing: a 503 means nothing was created. A 422 means the original
can't be copied, because it no longer passes validation or is larger than a copy may be: 2,000 files, 256 MiB in one
file or 1 GiB in all.

## Listen to an embedded app (`@mapifest/sdk/embed`)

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

## Use it with an AI assistant

The package brings a skill, a set of instructions, for AI assistants that run code, such as Claude Code. With it, an
assistant creates a mapplication from your programme or brochure or from public sources, changes one you have, puts one
on your web page, and writes code with this package. To turn it on, run this where the package is installed, with your
assistant's name after `--agent`:

```sh
npx skills sync --yes --agent claude-code
```

Or take the skill from GitHub, and the assistant installs the package itself:

```sh
npx skills add mapifest/sdk-js --yes
```

Both need Node 22.20 or later, and the one from GitHub needs Git as well. In Claude Code the skill is also a command, so
a request that starts with `/mapifest` is sure to use it.

The assistant reads your API token from the environment variable `MAPIFEST_API_TOKEN`, so set it there before you start
the assistant, and don't write it in the chat. A token with Read and Write is enough: the assistant saves, and you look
the map over in admin and publish it there. With a token that has Publish as well, it can publish when you tell it to,
and asks you first.

Before each change, the assistant keeps a copy of the mapplication on your computer, since Mapifest keeps no earlier
version. Keep that folder for as long as you may want something back.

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

## Read the source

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
