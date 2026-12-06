# Testing, security and quality

Test cases and results: `tests.csv` (16 tests, every AC covered). Traceability: each row of `tests.csv` has an `ac_id` that matches `requirements.csv`.

## Automated checks
- `docs/evidence/check_site.js` (Playwright, 2026-12-06) opens `src/index.html` at 1280 px and 375 px, clicks KK, RU and EN, and checks `<html lang>`, `<title>`, the 8 `data-section` blocks, empty translated nodes, horizontal scroll and console errors. Result: all checks passed, 0 console errors (T-15).
- `tests/site.spec.js` (Playwright, 23 checks for AC-01..AC-08 in KK, RU, EN at 1280 px and 375 px) passes; run `node --test tests/site.spec.js` (T-16).
- `python3 tests/validate_docs.py` checks the CSV files against the guide minimums.
- Lighthouse accessibility score 100 (T-11, `docs/evidence/t11.png`).
- All three dictionaries in `src/js/i18n.js` have the same 47 keys, 6 subjects and 3 achievements.

## Manual user testing
- Tester: a friend, initials K. D., own phone, 2026-12-06 (T-14). They found the education section and switched to Kazakh without help.
- Author: Microsoft Edge on desktop, KK/RU/EN, 375 px responsive mode (T-01 to T-12).
- Not done yet: Firefox and a second phone browser.

## Defects and corrections
- Review findings fixed before release are listed in `05_ai_review.md` (R-01 to R-05).
- T-13 (public HTTPS site) was FAIL until the public URL was opened in a browser; it is now PASS (2026-12-06, evidence `docs/evidence/t13.png`: Console shows no issues, requests return 200).

## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS: no `http://` URLs are requested by the site; a Content-Security-Policy meta tag limits loading to the site itself. The hosted URL was checked in T-13.
- Input validation: the site has no inputs or forms.
- Secrets: none in the repository; history checked for passwords, keys and tokens before tagging.
- Authentication: not implemented (`has_auth: false`).
- Failure handling: blocked `localStorage` is handled by try/catch; without JavaScript a `noscript` notice with name, university and GitHub link is shown.
- Backup: GitHub repository plus a local copy.
