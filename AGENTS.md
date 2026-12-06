# Agent instructions

## Scope
Static personal website (HTML, CSS, vanilla JS) for a KBTU student. Three languages: kk, ru, en. No frameworks, no build step, no external scripts, fonts or images.

## Commands
- Serve locally: `cd src && python3 -m http.server 8000`
- No build or install step.

## Conventions
- All visible text and metadata live in `src/js/i18n.js`; HTML only holds `data-i18n` keys.
- Every language needs every key. Keep terminology identical across languages.
- Required markers: `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`, `data-section` (intro, education, subjects, activities, projects, plans, contact, privacy).
- Switching language must update `<html lang>`, `<title>` and the meta description.
- Never invent facts about the owner. Unknown details stay out of the site until the owner supplies them.
- Never add phone, address, grades, documents, private photos or secrets.

## Acceptance criteria
See `docs/requirements.csv` (AC-01 to AC-10) and `docs/tests.csv`.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
