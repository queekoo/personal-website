# just me — personal website of Kamshat Nagyzkhan

A personal website in **Kazakh, Russian and English** for TSIS #01 (Software Engineering, KBTU).
It presents my education (KBTU, Information Systems, 3rd year; Lyceum No. 44, Oskemen), completed
subjects, projects, hobbies, future plans and contact information.

- Public URL: `https://<your-subdomain>/` (InfinityFree, HTTPS) — see `04_Demo.txt`
- Vibe-coding assistant: **Claude (claude.ai, model Claude Opus 5.5)**

## Tech stack
Plain **HTML5 + CSS3 + vanilla JavaScript**. No framework, no build step, no backend, no database,
no cookies, no forms, no tracking. Fonts: Google Fonts (Nunito, Pangolin, Caveat).

## Run locally
No installation is needed.
1. Download or clone the repository.
2. Open `index.html` in a browser (Chrome, Firefox, Edge or Safari).
3. Optional local server: `python -m http.server 8000` then open `http://localhost:8000`.

## Deploy (InfinityFree)
1. InfinityFree client area → hosting account → **File Manager** → folder `htdocs`.
2. Delete the default `index2.html` and upload `index.html`, `css/`, `js/`, `img/` (keep the structure).
3. Enable the free SSL certificate and open the `https://` address.

## Project structure
```
index.html          page structure (semantic HTML, all sections)
css/style.css       presentation (colours, layout, animations, responsive rules)
js/i18n.js          ALL visible text in three languages (kk / ru / en) — content
js/main.js          behaviour: language switch, menu, slideshow, typing text, counters, folders
img/                photos, icons and stickers
docs/               sitemap, UML diagrams (Mermaid source)
AGENTS.md           rules for AI coding assistants
```

## How the language switch works
Every translatable element has `data-i18n="key"` (or `data-i18n-attr="attr:key"`).
`main.js` replaces the text with `textContent` (never `innerHTML`) from `I18N[lang]` in `i18n.js`,
sets `<html lang>`, the page `<title>` and the meta description, and saves the choice in
`localStorage` (key `kn-lang`). Order: `?lang=` in the URL → saved choice → browser language → English.
On load the console warns if any key is missing in a language.

## Acceptance checks (manual)
See the traceability table in `01_Report.pdf`. Main checks: three languages on every section,
mobile layout at 390 px without horizontal scroll, keyboard navigation, alt text, HTTPS, no broken links.

## Image and content sources
| File | Source / owner | Notes |
|---|---|---|
| img/photo*.jpg | Personal photos of Kamshat Nagyzkhan | Published with my own consent |
| img/kbtu.jpg | Photo of the KBTU main building (provided by the author) | Public building |
| img/lyceum.jpg | Screenshot from 2GIS (2gis.kz), 2018 | Watermark kept; used for non-commercial study |
| img/sky.jpg, img/sky2.jpg, img/books.jpg, img/music.jpg, img/drawing.jpg | Images found on the internet, author unknown | Non-commercial student project; to be replaced with own photos (known limitation) |
| img/icons/*, img/stickers/* | Images found on the internet, author unknown | Background removed by the author; same limitation |
| ikigai clover, folder icons, favicon | Drawn in SVG/CSS for this site | Original |

## License
Code (HTML, CSS, JS): MIT License. Personal photos and texts: © 2026 Kamshat Nagyzkhan, all rights reserved.
