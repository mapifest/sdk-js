# Changelog

What changed in each version of `@mapifest/sdk`, the newest first.

The package stays at 0.x while the API is v0. A change that can break your code comes in a new minor version, such as
0.6.0, and its entry here says what to do about it. Anything else comes in a patch, such as 0.5.1. The range npm writes
when it installs the package, `^0.5.0`, takes the patches and leaves the next minor version for you to choose.

## 0.5.0

Three things a document can say that it couldn't before, and one that an answer can, each yours to use or leave out.
They take effect with an app's next publish.

- **Any media can carry a credit.** Give an image, a recording or a video an `attribution`: a `title`, such as
  "Photo: Jane Doe, CC BY 4.0", and, if you like, the `url` of the page it comes from. Set `showMediaAttribution` to
  `true` in the document, and the app shows the credit with the item, as a link when it has a `url`.
- **Directions can open the visitor's own maps app.** Put `RoutingProvider.NATIVE` first in `routing`, and the app's
  Directions button opens the place in Apple Maps on an up-to-date iPhone or iPad, and in Google Maps on everything
  else. The app then draws no route of its own, and doesn't need to know where the visitor is.
- **You decide how places are grouped on the map.** `map.clustering` takes the distance in pixels at which places become
  one group (`radius`), the last zoom level that groups them (`maxZoom`) and how many places make a group (`minPoints`).
  With `false`, every place has its own marker at every zoom level. Leave it out, and places are grouped as they were.
- **You can link to the places in an app's `showcase`.** Each of its `places` now has an `id`, and the place's page in
  the app is at `showcase.url` followed by `place/` and that `id`.

One thing can need a change in your code, in its types: `RoutingProvider` has `NATIVE` too now. A
`Record<RoutingProvider, …>` of yours needs an entry for it, and a `switch` that names every provider a `case`.

## 0.4.0

- **An app no longer has a font of its own.** `pwa.fontUrl` is gone from the types, so take it out of the documents you
  send. A save that still sends it goes through and leaves it out, and from its next publish the app's text is in the
  device's own font.
- **The package brings a skill for AI assistants**, such as Claude Code. With it, an assistant creates a mapplication from
  your programme or from public sources, changes one you have, and writes code with this package. The README says how to
  turn it on, under *Use it with an AI assistant*.
- **A save tells you which files are gone.** An upload that no save names within a day isn't kept, and a save that came
  too late said nothing of it. Its answer now has `missingUploads`, the addresses of those files, so you can upload them
  again. `createMapplication` and `updateMapplication` answer it too.
- **An id from `newMapplicationId` doesn't expire.** It used to after about a day.
- **`unpublishMapplication` is refused with 409 while the mapplication is being published**, as `deleteMapplication` is.
  It used to go through, and the end of the publish put the mapplication back online.
- **One picture's address no longer spoils another's.** A save that stores a picture you gave by its address used to
  change every address that begins the same, such as `…?id=12` beside `…?id=1`. And the default picture that takes the
  place of one that can't be fetched no longer goes into your texts and galleries.
- **A copy of a mapplication whose `adminIds` include you starts afresh**, as a copy of any other you're a co-admin of
  does. `cloneMapplication` used to give it the original's `adminIds` and settings, its owner's access included. A copy
  of your own keeps them.
- **A copy that starts afresh collects visitor statistics.** Its `analyticsEnabled` is `true`, where it used to be left
  out, which means off. If you don't want them, make the copy with `analyticsEnabled: false`.
- **A copy takes its settings in the same call.** Beside the `name`, `cloneMapplication` now takes the copy's `locales`
  and `routing`, the view its map opens with, what the map shows, `listed` and `analyticsEnabled`, so there's no save to
  make after it.
- **Any CSS colour works, and is stored as hex.** An app whose `pwa.themeColor` was a name, such as `teal`, couldn't be
  published, and one with `rgb(0 128 128)` had buttons you couldn't read. A save now turns every colour into hex, so
  `teal` comes back as `#008080`.
- **An image in a format that can't be opened says so.** A HEIC, HEIF or BMP image never went through, but the `error`
  only said that processing failed, or told you to check the file and upload it again. Now it tells you to save the
  image as JPEG first.

Version 0.3.0 also brought three things its entry left out:

- `exportError` says why a mapplication's last export failed, as `publishError` does for a publish.
- `isDetailReduced`, in `lastExport`, is `true` when the map's border was too large for every detail inside it.
- `uploadAppIcon` answers an `error` when the upload names no file, where it answered an empty address.

## 0.3.0

Less to write around each call, and one method for each job that took several.

- **`if (error)` is enough.** An `error` is never empty now, and an answer with `data` has none, so you can take the two
  out of an answer at once, and TypeScript still knows which you have:

  ```ts
  const { data: apps, error } = await api.listMapplications()
  if (error) throw new Error(error)
  ```

- **Errors handled in one place.** Give `createMapifestApi` a `handleError`, and each method answers its data alone.
- **A client typed by its scopes.** `createMapifestApi<'READ' | 'WRITE'>` offers only the methods those scopes allow.
- **`createMapplication`** creates a mapplication from a `name`, a `title` and anything else you want to set.
- **`updateMapplication`** opens a mapplication, hands its document to your function, and saves what it answers.
- **`awaitPublish` and `awaitExport`** wait for a build to end, and answer why when it failed.

Four things can need a change in your code, all of them in its types:

- A failure's `error` is typed as a string that isn't empty. Code that builds a failure of its own, such as a test, gives
  it a string literal or an `ApiFailure['error']`, and no longer any `string`.
- `'data' in response` no longer tells TypeScript that an answer is a success, nor `'error' in response` that it's a
  failure. Check `response.error` or `response.ok`.
- An object you type as a whole `MapifestApi` needs the four new methods.
- A function you type as `typeof createMapifestApi`, such as a test's stand-in, would have to take a `handleError` too.
  Type it as `(options: MapifestApiOptions) => MapifestApi` instead.

## 0.2.0

The first version on npm: a typed client for the Mapifest v0 API.

- **A method for every operation in [the API's reference](https://docs.mapifest.com/api/reference/v0).** Create, change,
  clone and delete mapplications, upload their photos and recordings, generate their narration, publish and export
  them, and read and manage your messages.
- **Answers, not exceptions.** Every method that calls the API answers an `ApiResponse<T>`: check `ok`, and TypeScript
  narrows the rest.
- **Uploads in one call.** `uploadMedia` sends a photo or a recording, waits while it's processed, and answers a media
  item ready to put in a document.
- **Types for a mapplication's document**, with enums for the values they ask for, such as `PlaceKind.POINT`.
- **`@mapifest/sdk/embed`**, which tells your page what visitors do in a mapplication it shows in an `<iframe>`.
- **The source, in TypeScript**, in the package's `src/` folder, so you can read what each call does.

The client runs on Node 18 or later, and `@mapifest/sdk/embed` in a browser. The package's one dependency is zod, for
its types.
