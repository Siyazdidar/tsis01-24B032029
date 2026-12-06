---
id: 6
date: 2026-12-06
tool: Claude (claude.ai, agent session with file and browser tools)
model: Claude Sonnet 5.5 (configured model claude-sonnet-5-5; the serving model may differ)
stage: review
---
## Prompt summary
Asked the agent to check how far the project is against the TSIS #01 guide and lecture, then to finish what it could. The agent reviewed the repository, ran the site in a headless browser, fixed small defects and wrote the review table.

## Exact prompt
Message 1 (with the attached guide, lecture PDF, template zip and project zip, translated from Russian): "tsis01-24B032029 is mine, check how far I have got."

Message 2: "in short, finish it"

Message 3: "I thought about it, I am very tired, can you finish everything"

(The original messages were written in Russian.)

## Complete response
Reply to message 1 (summary of the full reply, in Russian in the original): the site passes the automated markers (language buttons, html lang, 8 data-section blocks, no horizontal scroll at 375 px, no console errors, 47 translation keys in each language). requirements.csv, the diagrams and the design decisions meet the minimums. Not done: deployment (site_url empty while T-13 was marked PASS with an empty Network screenshot), ai/exchange files empty, initial prompt and first output missing from docs/evidence, 05_ai_review empty, reflection 36 words, checkpoints empty, submission/ missing 01_Report.pdf, 03_AI_Evidence.pdf and 05_presentation.pptx, tests.csv in the wrong format (semicolons, DD.MM.YYYY, BOM, evidence names), only three commits and no v1.0 tag, empty known_limitations. Minor: favicon contains an http:// namespace string, one screenshot taken at 400 px with browser auto-translate active.

Reply to message 2: normalized tests.csv, renamed evidence files, added docs/evidence/check_site.js and test T-15, marked T-13 FAIL because there was no verified public URL, replaced the favicon with base64, added a CSP meta tag, made Escape return focus to the menu button, extended the noscript notice, filled 04_testing.md, 05_ai_review.md (R-01 to R-05), submission.json known_limitations and 04_Demo.txt, and made three commits. Said that real AI exchanges, the reflection and deployment could not be invented.

Reply to message 3: asked for the site URL, tester initials, whether earlier AI chats were saved and whether checkpoints took place. The URL https://24b032029.freedev.app was given; the other questions were not answered.

## Output used
The code changes and review table described above (R-01 to R-05), check_site.js, and the normalized tests.csv.

## Problems found
See docs/05_ai_review.md and the list above. The agent could not open the public URL from its environment, so the hosted site was not verified by it.

## Changes made
Commits db171fb, c8cc960, 22deab6 (site hardening, tests.csv and evidence, documentation).

## Verification sources
Playwright run of docs/evidence/check_site.js (all checks passed in kk, ru, en at 1280 px and 375 px); grep for "http://" in src; json validation of submission.json. The author must re-check every finding before submission.
