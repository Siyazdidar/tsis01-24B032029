# TSIS #01 personal website

## Student
Didar Siyazbekov, ID 24B032029, group Tue 13 - 16. KBTU, Information Systems, 3rd year.

## Links
- Website: see `submission.json` (`site_url`)
- Repository: https://github.com/Siyazdidar/tsis01-24B032029
- Vibe-coding platform: Claude (claude.ai)

## Scope
A one-page personal website in Kazakh, Russian and English: intro, education, subjects, activities, projects, plans, contact, privacy statement. No login, no forms, no analytics, no cookies.

## How to run
Static site, no build step. Open `src/index.html` in a browser, or serve it:
`cd src && python3 -m http.server 8000` then open http://localhost:8000.
Automated tests: `node --test tests/site.spec.js` (needs the `playwright` package with Chromium; covers AC-01 to AC-08).
Deploy: upload the contents of `src/` into `htdocs/` via InfinityFree File Manager or FTP.

## Repository map
- `src/` website (`index.html`, `css/style.css`, `js/i18n.js` all text in 3 languages, `js/app.js` logic)
- `docs/` requirements, privacy, design, testing, AI review, deployment, reflection, checkpoints, CSVs, diagrams, evidence
- `ai/` AI exchanges (exact prompts and responses)
- `submission/` files for the course submission

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
