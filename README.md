# Reel History: period dramas on a real history timeline

A static site (plain HTML, CSS, JavaScript, no build step). Open `index.html` in a browser, or upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages) and point your domain at it.

## Files
- `index.html`: page layout and filter panel
- `styles.css`: look and feel. Each era section has `data-era="…"`, so the theme can change by period (see the `.era[data-era=…]` rules)
- `app.js`: filtering and rendering
- `data/titles.js`: **all content**. Add titles, world history events and eras here. Field guide at the top of the file.

## Adding a title
Copy one block in `TITLES`, give it a new `id`, and fill in the fields. Real people listed in `figures` automatically link titles together ("Same people appear in…") and show up in the figure filter.
