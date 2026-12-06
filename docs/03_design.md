# Design

## Sitemap and wireframes
`diagrams/sitemap.mmd`, `diagrams/wireframes.md` (desktop and mobile).

## UML diagrams
- Sequence diagram: `diagrams/sequence_language_switch.mmd`
- Component diagram: `diagrams/component.mmd`

## Architecture and page structure
Static single page. `index.html` holds structure and `data-i18n` keys; `css/style.css` holds presentation; `js/i18n.js` holds all text in three languages; `js/app.js` applies translations, builds the subjects and achievements lists, and runs the mobile menu. Each content block is a `<section data-section="...">`.

## Navigation
Sticky header with anchor links to each section. At 800 px width and below the links collapse into a menu button (`data-testid="menu"`). A skip link is the first focusable element. The language buttons stay visible on every screen size.

## Language switching
Buttons `lang-kk`, `lang-ru`, `lang-en` call `setLang()`, which sets `<html lang>`, `<title>`, the meta description and every `data-i18n` element, then saves the choice. `?lang=xx` in the URL also selects a language. Default is Russian.

## Storage
Only `localStorage` key `lang`, wrapped in try/catch so the site still works if storage is blocked. No cookies, no server data.

## Design decisions and trade-offs
1. **One page instead of many pages.** Simple, fast, and the language selector is always available. Trade-off: longer page and less separate-page SEO.
2. **Client-side dictionary (`i18n.js`) instead of separate HTML files per language.** One source of truth, no duplicated markup, easy to keep translations consistent. Trade-off: content is not visible without JavaScript (a `noscript` notice is shown) and crawlers see little text.
3. **No frameworks or external assets.** Smaller attack surface, no mixed-content risk, fast load. Trade-off: more hand-written code and system fonts only.

## Reused components
None. See `LICENSES.md`.
