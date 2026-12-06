# Deployment and launch

## Hosting platforms (all must use HTTPS)
InfinityFree (free hosting and free subdomain); GitHub (repository).

## Public URL
https://24b032029.freedev.app (InfinityFree free subdomain, HTTPS)

## Release tag
v1.0. The full 40-character commit SHA is given in the submission form (`git rev-parse v1.0`); it cannot be written inside the commit it identifies.

## Launch date
2026-12-06 (date of the public-URL check T-13)

## Screenshots
- `docs/evidence/t13.png`: DevTools Console and Network on the public URL (T-13)
- `docs/evidence/t01.png` to `t12.png`: functional checks (see `tests.csv` for which test each belongs to)

## Checks on hosted site
- T-13: the public HTTPS URL opens; the Console shows no issues; requests return status 200.
- T-15 (`docs/evidence/check_site.js`) and T-16 (`tests/site.spec.js`) were run against the local copy of `src/`.

## Hosting limitations
- The free plan does not let me set HTTP headers, so the Content-Security-Policy is a `<meta>` tag (see R-02 in `05_ai_review.md`).
- The page text is rendered by JavaScript; without JavaScript only a short notice is shown (see `submission.json`).
