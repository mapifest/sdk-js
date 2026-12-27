# Create an app

## 1. Read the material

Find out what the map is of, where it is, its language, and its dates. Ask the person for what is missing, all of it at
once, and go on meanwhile with what you have.

## 2. Find each position

In this order:

1. **The person's material**, when it gives one: a coordinate, an address, a list.
2. **The organiser's or the venue's own web site.** Look there before you measure a drawing: it often has an online map
   with every position.
3. **A public source**, as [public-sources.md](public-sources.md) says.
4. **A drawn map.** It's rarely to scale, so first find several things on it whose positions you can look up, such as a
   church, a school, a station or street crossings. Place the rest from those, and measure how far off that puts one of
   them you left out. These positions are approximate.
5. **Nothing gives a position:** put the place at the venue, or in the middle of town.

Note which positions are approximate, for your report. Don't write it in the app's own texts, which visitors read.

Then compare the positions with each other. One that is far from the rest, or on the same spot as another, is probably
wrong.

## 3. Create it

- **Set the language and the time zone from the map**, `locales` and `timezone`. Left out, they come from the person's
  account, which may be in another country. The first language also decides how times look: the README has an example.
- **Set the address too**, `desiredSlug`, so that the person only has to press Publish. Say what it is, and that
  Mapifest checks only then whether it's free.
- **Leave out `listed`**, so that the app isn't in Mapifest's showcase.

## 4. Write the places

- **An `id` in words**, such as `old-town-hall`: it's the end of the place's page address.
- **An icon from [icons.md](icons.md).** Search it for what the place is. It also says what to do when nothing there fits.
- **A programme entry needs an end time.** Where the programme gives none, ask. Until you have the answer, leave the
  entry out and put its start in the place's text.
- **An event after midnight** belongs to the next date, even when the programme prints it under the day before.
- **Upload each photo** with `uploadMedia`. Don't give the app a photo's address on another site.

## 5. Save it, and check what was stored

Read the app back with `getMapplication` and compare it with your material:

- every place is there, with its icon, its hours and its programme;
- the times, converted back to the app's time zone, are the ones in the programme;
- the save's answer had no `missingUploads`, and each photo is at the address the app has for it: a `HEAD` request
  answers 200.

You can't see the map before the app is published, and you don't need to. Check the positions as numbers, and leave
looking to the person, in admin.

## 6. Report

- **Link to the app in admin**, `https://admin.mapifest.com/admin/mapplication/<id>`. There they can drag a pin, and
  publish.
- **List the positions that need a look**, approximate ones and ones you put at the venue, by name.
- **Say what's missing**: entries without an end time, places you left out, photos you didn't find.
- **Say that the map has no border yet.** Without one, visitors have no detailed map offline, and the app can't be
  exported. They draw one on the Map tab in admin.
- **Say that visitor statistics are off**, and that they can turn on Analytics on the Expert tab before they publish.
- **From now on, the app in Mapifest is the original.** If you leave a script behind, say that running it again would
  undo whatever has been changed in admin. Make later changes as [change-an-app.md](change-an-app.md) says.
