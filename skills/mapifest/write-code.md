# Write code with the SDK

The README has a sample of each step, and says what an error looks like and when to try again. Besides that:

- **Read the token from the environment.** A token with Read and Write is enough for a script that doesn't publish.
- **Change only what the script is for.** Take the app as it's stored, change those fields and save it. A script that
  holds the places in a file and writes them all over the app undoes whatever people have changed in admin.
- **Choose how to save by who decides.** Where the script decides by itself, `updateMapplication` is enough. Where
  someone looks at the change first, use `openForEditing` and then `saveMapplication` with `expectedUpdated`.
- **Find a place by its `id`**, not by its title or its position, which people change.
- **Convert a programme's times with the app's `timezone`**, for each date by itself. A fixed difference goes wrong when
  the clocks change.
- **Let the first run only print** what it would change. Before the first real one, keep a copy, as
  [change-an-app.md](change-an-app.md) says.
- **Leave publishing out** unless the person asks for it. If they do, say that whatever the script saves then goes
  online without anyone looking at it.
