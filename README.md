# Reel History: period dramas on a real history timeline

A static site (plain HTML, CSS, JavaScript, no build step). Open `index.html` in a browser, or upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages) and point your domain at it.

## Files
- `index.html`: page layout and filter panel
- `styles.css`: look and feel. Each era section has `data-era="…"`, so the theme can change by period (see the `.era[data-era=…]` rules)
- `app.js`: filtering and rendering (era view)
- `world.js`, `world.css`: the World view, with region lanes side by side on one shared time axis. Open it with the "World view" button or `index.html#world`
- `data/titles.js`: **all content**. Add titles, world history events and eras here. Field guide at the top of the file.

## Eras so far
Birth of the universe and Earth · Early humans and the cave age · First farms and cities · Tudor & Renaissance · Baroque & Stuart age · Georgian & Revolutions · Regency · Victorian age

Years before year 1 are negative numbers in `data/titles.js` (-3000 is 3000 BCE; -4.54e9 is 4.54 billion years ago).

## Posters and where to watch
Run the "Update posters from TMDB" workflow in the repository's Actions tab. It uses the `TMDB_TOKEN` repository secret, so the token never appears in the code.

## Adding a title
Copy one block in `TITLES`, give it a new `id`, and fill in the fields. Real people listed in `figures` automatically link titles together ("Same people appear in…") and show up in the figure filter.
