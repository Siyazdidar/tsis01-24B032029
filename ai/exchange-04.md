---
id: 4
date: 2026-12-06
tool: Claude (claude.ai, agent session with file and shell tools)
model: Claude Sonnet 5.5 (configured model claude-sonnet-5-5; the serving model may differ)
stage: debugging
---
## Prompt summary
Find the cause of three defects found during the repository review (tests.csv format, T-13 marked PASS without evidence, t07.png taken at 400 px with browser translate on), fix them and explain how to verify. The wording of this prompt was suggested by the assistant earlier in the same session and sent unchanged by the author. The three defects were real findings of the earlier review (see exchange 06).

## Exact prompt
Context: while reviewing the repository these defects were found: docs/tests.csv was in the wrong format (semicolon delimiter, DD.MM.YYYY dates), test T-13 was marked PASS without evidence, and the screenshot t07.png was taken at 400 px width with browser auto-translate enabled. Task: find the cause of each defect, propose and apply fixes, and explain how I can verify them. Do not invent new bugs.

## Complete response
I checked each defect against the files and the git history. Two of them were already corrected earlier in this session; for those I confirm the fix and give the cause. I did not look for new bugs.

| Defect | Cause found | Fix | How you verify it |
| --- | --- | --- | --- |
| docs/tests.csv in the wrong format (semicolons, DD.MM.YYYY dates, BOM, CRLF) | The version committed in git (0c39150) was a correct comma-separated file; only your working copy was different. That combination (`;` separator, `DD.MM.YYYY`, BOM, CRLF) is what a spreadsheet program in a Russian or Kazakh locale writes when a CSV is re-saved, so the file was most likely edited and saved in Excel. This is an inference; the files do not record which program was used. | Already applied (commit c8cc960): converted to commas, `YYYY-MM-DD`, LF, no BOM. New: `tests/validate_docs.py` checks columns, delimiter, BOM, CRLF, dates, PASS/FAIL, evidence files and the guide minimums. | `python3 tests/validate_docs.py` must print `errors=0` and exit with code 0. Do not open tests.csv in Excel and save it again; edit it in a text editor. |
| T-13 marked PASS without evidence | The row said "Public HTTPS URL opens" while `site_url` was still `https://` and `06_deployment.md` was empty. Its screenshot (t13.png, 726x482) shows the DevTools Network tab with the filter on "Fetch/XHR" and an empty list; that filter hides pages, scripts and styles, so the picture proves nothing about the site. | Already applied (commit c8cc960): result set to FAIL and the actual text says the URL is recorded but not yet checked in a browser. I cannot open the URL from my environment, so I did not set PASS. | Open https://24b032029.freedev.app, press F12, Network tab, turn the filter to "All", reload in KK, RU and EN; there must be no red rows and no `http://` requests, and the Console must have no errors. Take a screenshot of that, save it as `docs/evidence/t13.png`, change T-13 to PASS and fill in `actual`. |
| t07.png taken at 400 px with auto-translate on | The screenshot's own DevTools bar reads "Responsive 400 x 642", not 375, and the DOM panel shows an injected `goog-gt-` element, which is created by the browser's translate feature. Both facts are visible in the image. | New screenshot `docs/evidence/t07_375.png`, taken with Playwright at exactly 375 px in English with no translation (page width 375, scrollWidth 375, no `goog-gt` element). T-07 now points to it and the `fix` column explains the change. The old t07.png is kept in the folder. | Open `t07_375.png` and check the width and the language bar. Or in Edge: F12, device toolbar, set 375 in the width box, switch off "Translate" in the address bar menu, reload. The AC-07 tests in `tests/site.spec.js` check the same thing automatically. |

Remaining item that only you can fix: T-14 (the friend's test) is PASS with no evidence file. The validator prints this as a warning. A short note with the tester's initials in `docs/04_testing.md` is enough, but a screenshot or a photo of the screen with their permission would be better.

Changes made: `docs/tests.csv` (T-07 evidence and fix), new `docs/evidence/t07_375.png`, new `tests/validate_docs.py`. Nothing in `src/` was changed.

## Output used
The causes, the new validator tests/validate_docs.py, the 375 px screenshot and the verification steps.

## Problems found
The three defects above. Cause of the CSV format is an inference (spreadsheet re-save), not a proven fact. T-13 remains unresolved until the author checks the public URL. T-14 has no evidence file.

## Changes made
docs/tests.csv (T-07 evidence and fix columns), docs/evidence/t07_375.png (new), tests/validate_docs.py (new). The CSV format and T-13 status had already been corrected in commit c8cc960.

## Verification sources
`git show 0c39150:docs/tests.csv` (committed file used commas); image sizes read from the files (t07.png 1390x906, t13.png 726x482); the DevTools bar and DOM panel visible in t07.png and t13.png; Playwright run at 375 px (width 375, scrollWidth 375, no goog-gt element); `python3 tests/validate_docs.py` printed errors=0 with exit code 0.
