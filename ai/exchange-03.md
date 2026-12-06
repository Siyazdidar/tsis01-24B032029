---
id: 3
date: 2026-12-06
tool: Claude (claude.ai, agent session with file and shell tools)
model: Claude Sonnet 5.5 (configured model claude-sonnet-5-5; the serving model may differ)
stage: testing
---
## Prompt summary
Write an automated Playwright test for AC-01..AC-08 in three languages at 1280 px and 375 px, run it, and report the result. The wording of this prompt was suggested by the assistant earlier in the same session and sent unchanged by the author.

## Exact prompt
Context: the website is in src/, acceptance criteria AC-01..AC-10 are in docs/requirements.csv, existing tests are in docs/tests.csv, and the required data-testid and data-section markers are described in AGENTS.md. Task: write an automated Playwright test tests/site.spec.js that checks AC-01..AC-08 in all three languages at 1280 px and 375 px. Run it and show me the result. Do not change anything in src/ without explaining why.

## Complete response
I wrote `tests/site.spec.js` and ran it. It uses only Node's built-in test runner and the `playwright` package, starts a small local web server for `src/`, and needs no changes to `src/`.

**What it checks (23 tests)**

| AC | What the test does | Languages and sizes |
| --- | --- | --- |
| AC-01, 02, 03 | Clicks the language button; checks `<html lang>`, a meaningful title, the education heading, no Cyrillic on the English page, no Kazakh-only letters on the Russian page, Kazakh letters on the Kazakh page, no console errors | KK, RU, EN at 1280 px and 375 px |
| AC-04 | Selects each language, reloads, checks the language is kept | KK, RU, EN |
| AC-05 | Education block contains KBTU, Information Systems, 3rd year and Gymnasium No. 60 (expected strings are written in the test, not read from the dictionary) | KK, RU, EN at both sizes |
| AC-06 | Exactly 6 subject cards, each with a title and a description | KK, RU, EN at both sizes |
| AC-07 | `scrollWidth` is not larger than `clientWidth` | KK, RU, EN at 375 px |
| AC-08 | Menu button visible, nav hidden, tap opens the nav (8+ links), a link tap closes it, Escape closes it and focus returns to the menu button | 375 px |

**Result:** `node --test tests/site.spec.js` gives 23 passed, 0 failed, about 5 seconds.

**Checking that the tests can fail.** I temporarily changed "Gymnasium No. 60" to "No. 61" and forced a 600 px wide block. The run then gave 18 passed and 5 failed (AC-05 in English at both sizes and AC-07 in all three languages). I restored both files and the run is green again, so the tests do detect these defects.

**Limits to be honest about.** The tests run on a local server, not on the public URL, so they do not replace T-13. They run in Chromium only, so they do not replace a Firefox or phone-browser check. AC-09 and AC-10 (privacy text and GitHub link) are not covered, as you asked for AC-01..AC-08.

**Changes:** nothing in `src/`. I added the `tests/` folder, test T-16 in `docs/tests.csv`, and the run command in `README.md`.

To run it yourself: `cd tsis01-24B032029 && node --test tests/site.spec.js`.

## Output used
tests/site.spec.js (23 tests), test T-16 in docs/tests.csv, the run command in README.md.

## Problems found
No defect in src/ was found: all 23 tests passed on the first run. A deliberate defect (wrong text, 600 px wide block) was used once to confirm that the tests fail when they should, then reverted.

## Changes made
Added tests/site.spec.js, one row in docs/tests.csv, one line in README.md. Nothing changed in src/.

## Verification sources
Own run of `node --test tests/site.spec.js` on 2026-12-06: 23 pass, 0 fail; mutation run: 18 pass, 5 fail; final run after restoring the files: 23 pass, 0 fail. `git status` showed only the new tests/ folder after restoring.
