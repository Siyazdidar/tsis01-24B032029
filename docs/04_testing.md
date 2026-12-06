# Testing, security and quality

> Fill this file only with tests you really ran. Planned tests are in `tests.csv`; record actual results, dates and evidence there.

## Automated checks
TODO: e.g. Lighthouse / axe results with screenshot in `docs/evidence/`.

## Manual user testing
TODO: name (or initials) of the other tester, date, device, what they did, problems they found.

## Defects and corrections
TODO: list real defects and the commit that fixed each.

## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS: verify on the deployed URL (T-13).
- Input validation: the site has no inputs or forms.
- Secrets: none in the repository; check history before tagging.
- Authentication: not implemented (`has_auth: false`).
- Failure handling: blocked `localStorage` handled by try/catch (T-14).
- Backup: GitHub repository plus a local copy.
