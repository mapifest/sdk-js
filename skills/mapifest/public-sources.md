# Public sources

| For | Use | On what terms |
| --- | --- | --- |
| where a sight is | Wikidata | free to use |
| facts for a text | Wikipedia, or the place's own web site | write your own text from them |
| photos | Wikimedia Commons | credit each photo |

## Before you ask Wikidata or Wikimedia

They ask every program to name itself and give a contact, in its `User-Agent`, and answer twenty times as many requests
from one that does. Ask the person what you may give: the address of a web site is enough. Never give their name or email
address unasked. Without a contact, ask at most once every ten seconds, and ask for many things at once.

If they don't answer, or refuse, wait a minute and try again. If that doesn't help either, tell the person and stop. Don't
fill in what's missing from memory.

## Find sights in Wikidata

Send this to `https://query-next.wikidata.org/sparql`, with the map's own area and languages in it. The older address,
`query.wikidata.org`, closes in June 2027.

```sparql
SELECT ?item ?itemLabel ?itemDescription ?lat ?lon ?photo WHERE {
  ?item p:P625/psv:P625 ?point .
  ?point wikibase:geoLatitude ?lat ; wikibase:geoLongitude ?lon .
  FILTER(?lat > 58.925 && ?lat < 58.965 && ?lon > 23.50 && ?lon < 23.57)
  OPTIONAL { ?item wdt:P18 ?photo }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en,et" }
}
LIMIT 300
```

- **Leave out what nobody goes to see**: companies, schools, streets, districts, ditches, islands you can't get to,
  accidents and crimes, and whatever is no longer there.
- **Don't trust the point of something large**, such as a bay, a lake, a canal or a nature reserve. It can be kilometres
  from where a visitor would go. Find the spot they go to in another source.

## What not to use

- **OpenStreetMap's public servers**, neither to search for places nor to look up an address. Their rules limit
  commercial services such as Mapifest, and AI assistants too.
- **Another company's map or aerial pictures**, to read positions from, unless its terms allow that.
- **A photo from a web site**, unless it's the person's own.

There is no source here for playgrounds, saunas and trails. Say so, and ask for a list or a web page that has them.

## Use a photo from Wikimedia Commons

1. **Read the file's page** for its author, its licence, and how the author asks to be credited. One request can ask
   about 50 files.
2. **Download a smaller copy**, `https://commons.wikimedia.org/wiki/Special:FilePath/<file name>?width=1920`, two at a
   time at most.
3. **Upload it** with `uploadMedia`. Don't put its address on Wikimedia in the app: a save that can't fetch the photo
   can put a default picture in its place, and doesn't tell you.
4. **Credit it in its `alt`**, after the words that describe it: "Photo: Paul Lenz, Wikimedia Commons, CC BY-SA 2.5".
