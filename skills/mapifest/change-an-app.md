# Change an app

## 1. Open it, and keep a copy

Open the app with `openForEditing`, and before you change anything, write its whole answer to a new file on the
person's computer, such as `mapifest-copies/<id>/<date and time>/opened.json`. This copy is the only way back.

## 2. Make the change

Work on a second copy. Change what was asked and nothing else. Every `id` stays as it is, and so does the order of
places, photos and entries.

If the change makes another text untrue, such as "Fifteen sights" when one is taken out, leave that text as it is, tell
the person, and offer to change it.

## 3. Show what will change

Compare the two, field by field, and tell the person what the save will do. **Say first what will disappear**: places,
routes, programme entries, texts, photos, recordings.

- If anything would disappear that they didn't ask to have removed, stop and ask.
- A save deletes the photos and recordings that the app no longer uses. So before you save, download each one that your
  change removes into the folder of the copy, in the largest of its `sources`, and note there which place it was on.

## 4. Save

Use `saveMapplication` with the `updated` you got when you opened the app as `expectedUpdated`. If it answers 409,
someone has saved the app since. Open it again, keep that copy as well, make the change on it, and show it again.

## 5. Check, and report

Read the app back and compare it with your copy: it differs in what was asked, and in nothing else. The addresses of its
files don't count, nor do the small pictures of the map that Mapifest draws by itself: opening and saving an app change
both. Then tell the person:

- what changed, with a link to the app in admin, `https://admin.mapifest.com/admin/mapplication/<id>`;
- that a published app shows the change once they publish it again, there;
- where the copy is, and that it can bring the app back as it was.

## Undo a change

1. **Open the app and keep a copy of it as it is now**, as before any change.
2. **Start from the copy they want back**, and leave out its `adminIds`, `desiredSlug` and `listed`. Those then stay as
   they are now. With the copy's `adminIds`, someone the owner has removed since would get back in.
3. **Is that copy more than 20 hours old?** Then upload each photo and recording that you kept beside it, with
   `uploadMedia`, and put what it answers where the old one was, with the old one's `alt` and other texts. A newer copy
   brings its files back by itself, and so does an older one the files that the app still uses.
4. **Show what will change, and save**, as above, with the `updated` from step 1.
5. **Look at `missingUploads`** in the answer. It lists files that Mapifest no longer has: upload those from the kept
   files, and save again.
6. **Check** that each photo is at the address the app now has for it: a `HEAD` request answers 200.
