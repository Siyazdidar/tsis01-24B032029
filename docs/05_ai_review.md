# AI workflow and agentic review

## Context given to the agent
Claude Code (Claude Sonnet 5.5, 2026-12-06) was given the task brief and submission guide, the whole repository (`src/`, `docs/`, `AGENTS.md`, `README.md`), and the required markers for automated checks. It ran the site in a headless browser (three languages, 1280 px and 375 px) and reviewed `src/` against the requirements, security, accessibility and maintainability.

## Review findings
Each finding must be checked by the author before submission (open the file, reproduce, run `check_site.js`).

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Replace the `http://www.w3.org/2000/svg` favicon data URI with a base64 one so no `http://` string remains in the page | accepted | The string is only an XML namespace, but a scanner for insecure `http://` assets could flag it; zero cost to remove | `src/index.html`, `grep -c "http://" src/index.html` returns 0, T-15 |
| R-02 | Add a Content-Security-Policy meta tag (`default-src 'none'`, scripts and styles from self, images self and data:) | accepted | The site uses no external resources, so the policy blocks injected third-party content at no cost; hosting cannot set headers | `src/index.html`, T-15 (0 console errors with CSP) |
| R-03 | On Escape, close the mobile menu and return focus to the menu button | accepted | Keyboard users lose their place otherwise (accessibility, NFR-02) | `src/js/app.js`, manual keyboard check |
| R-04 | Prerender all page text in HTML so it is visible without JavaScript and to crawlers | corrected | Full duplication would break the single-dictionary design (NFR-06). Instead the `noscript` notice now also shows name, university and GitHub link | `src/index.html` (noscript), `03_design.md` decision 2 |
| R-05 | Move translations from `i18n.js` to separate JSON files loaded with `fetch()` | rejected | `fetch()` fails on `file://` and adds requests and a failure mode; a script-tag dictionary is simpler and works offline | `03_design.md` decision 2, `AGENTS.md` conventions |
