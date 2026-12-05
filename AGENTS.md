# AGENTS.md — rules for AI coding assistants

## Scope
Static personal website of Kamshat Nagyzkhan (KBTU, Information Systems). One page, three languages
(kk / ru / en). Hosted on InfinityFree (static files only). Out of scope: backend, login, database,
forms, analytics, paid services.

## Files
- `index.html` — structure only. Every visible text needs `data-i18n` or `data-i18n-attr`.
- `js/i18n.js` — all texts. A new key must be added to **en, ru and kk** at the same time.
- `js/main.js` — behaviour. Use `textContent`, never `innerHTML` with translated or external text.
- `css/style.css` — presentation. Colour palette: Vanilla Cream #FFF7E6, Blush Petal #F7C8D3,
  Rosewood #B46A72 (text/buttons #9A4F58), Sage Leaf #A8B58A, Misty Sky #A9B7C6, Midnight Lagoon #2D3A47.

## Commands
- Run: open `index.html`, or `python -m http.server 8000`.
- Check translations: open the browser console — no "Missing … keys" warning may appear.
- Check mobile: DevTools device toolbar, iPhone (390 px) — no horizontal scroll.

## Conventions
- Semantic HTML (header, nav, main, section, figure, footer); one `h1`.
- Every meaningful image has `alt` in all three languages; decorative images have `alt=""` + `aria-hidden`.
- Animations must respect `prefers-reduced-motion`; nothing flashes more than 3 times per second.
- Keep the design (sky, notebook, macOS windows, dock) unless the owner asks to change it.

## Acceptance criteria (must stay true)
1. All content, buttons, alt texts and metadata exist in Kazakh, Russian and English.
2. Language can be switched from every section; the choice is remembered.
3. Layout works from 360 px to 1440 px without horizontal scrolling.
4. No private data: no phone, home address, grades, documents or student ID.
5. No secrets, API keys, trackers, cookies or third-party scripts except Google Fonts.

## Forbidden
- Inventing facts, achievements, grades or certificates about the owner.
- Adding packages, frameworks or paid services without approval.
- Publishing personal photos the owner did not approve.
- Uploading passwords or hosting credentials to the repository.

## Review gate
Show the planned change and changed files first. The owner checks the result in the browser
(desktop + mobile, three languages) before it is uploaded to hosting.
