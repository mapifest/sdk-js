# Changelog

What changed in each version of `@mapifest/sdk`, the newest first.

The package stays at 0.x while the API is v0. A change that can break your code comes in a new minor version, such as
0.3.0, and its entry here says what to do about it. Anything else comes in a patch, such as 0.2.1. The range npm writes
when it installs the package, `^0.2.0`, takes the patches and leaves the next minor version for you to choose.

## 0.2.0

The first version on npm: a typed client for the Mapifest v0 API.

- **A method for every operation in [the API's reference](https://docs.mapifest.com/api/reference/v0).** Make, change,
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
