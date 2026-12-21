# Classical picks for Kal

A small website without any frameworks or build steps. To preview it, double-click `index.html`.

## What is where?

| File | What it does | Change it when… |
|---|---|---|
| `moods.js` | The moods: titles, intro texts, Spotify links, order of pieces | you want to edit or re-sort a playlist |
| `pieces.js` | Every piece with its story and listening tip | you want to edit a text or add a piece |
| `style.css` | The design. Colours and fonts are at the very top | you want to change the look |
| `background-*.jpg` | The two chrome backgrounds (pick one at the top of `style.css`, section 2) | you want another background |
| `icons/` | The icons on the playlist cards (black PNGs, transparent background) | you want a different icon: put a PNG here and write its name in `moods.js` |
| `index.html` | Start page with the greeting | you want to change the greeting |
| `mood.html` | Empty frame used by every mood page | rarely |
| `script.js` | Puts the texts into the pages | rarely |

## Common changes

**Add a Spotify playlist:** in Spotify, choose Share → Copy link. In `moods.js`, paste it between the quotes:

```js
spotify: "https://open.spotify.com/playlist/...",
```

**Move a piece to another mood:** in `moods.js`, cut its id (e.g. `"debussy-mer"`) and paste it into another list.

**Add a piece:** copy a block in `pieces.js`, give it a new id, then add that id in `moods.js`.

**Something is missing or the page is blank?** Usually a forgotten comma or quote. Press F12 in the browser and open "Console" to see the file and line.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub.
2. Choose "uploading an existing file", drag in all files from this folder and commit.
3. Open Settings → Pages. Under "Branch" choose `main` and `/ (root)`, then Save.
4. After a minute or two, the address appears on the same page.
