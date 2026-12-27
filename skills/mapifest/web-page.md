# Put a map on a web page

- **The map has to be published first**, since the page shows it from its public address.
- **The frame to paste is in Mapifest's [F.A.Q.](https://mapifest.com/faq)**, under "Can I use the map on my
  website?". Change its address and its title, and keep its `allow` list: that is what lets visitors ask for directions
  from where they are.
- **To know what visitors do in the map**, such as which places they open, use `connectMapplication` from
  `@mapifest/sdk/embed`. The README has it under *Listen to an embedded app*. It works when the app's owner has the Pro
  plan or a higher one.
- **No API token in the page.** Neither the frame nor `connectMapplication` needs one, and anyone can read what is in a
  page.
