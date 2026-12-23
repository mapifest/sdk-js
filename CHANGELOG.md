# Changelog

What changed in each version of `@mapifest/sdk`, the newest first.

The package stays at 0.x while the API is v0. A change that can break your code comes in a new minor version, such as
0.4.0, and its entry here says what to do about it. Anything else comes in a patch, such as 0.3.1. The range npm writes
when it installs the package, `^0.3.0`, takes the patches and leaves the next minor version for you to choose.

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
