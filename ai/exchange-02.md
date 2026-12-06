---
id: 2
date: 2026-12-06
tool: Claude (claude.ai, agent session with file tools)
model: Claude Sonnet 5.5 (configured model claude-sonnet-5-5; the serving model may differ)
stage: planning
---
## Prompt summary
Compare docs/requirements.csv with the submission guide minimums and plan the remaining work before the deadline. The wording of this prompt was suggested by the assistant earlier in the same session and sent unchanged by the author.

## Exact prompt
Context: repository tsis01-24B032029 (static website, 3 languages). Requirements are in docs/requirements.csv, project rules are in AGENTS.md and in the TSIS #01 Submission Guide. Task: compare requirements.csv against the guide (at least 8 FR, 6 NFR, 6 US with acceptance criteria, 2 iterations) and write a prioritized plan of what remains before the submission deadline today at 23:59 (UTC+5). Do not invent any facts about me. Output: a list of items with priority and a time estimate.

## Complete response
## Requirements check against the guide

| Guide minimum | Your requirements.csv | Status |
| --- | --- | --- |
| At least 8 FR | 9 FR | met |
| At least 6 NFR | 6 NFR | met |
| At least 6 US | 6 US | met |
| Each US has acceptance criteria | US-01..US-06 have 1 or 2 AC each (10 AC in total) | met |
| At least 2 iterations | iterations 1 and 2 are used | met |
| Every AC is covered by a test | all 10 AC appear in tests.csv | met |
| Valid parents | no broken parent references | met |

Two observations that are not guide violations: FR-03, FR-05, FR-06, FR-07 and FR-08 have no user story of their own, and NFR-02 to NFR-06 have none either; they are covered by the page content and by the general tests. If time is left, adding one user story with one AC for FR-05 (subjects) would make the backlog more consistent, but it is optional. The requirements part of the project is done.

## Plan until 23:59 (UTC+5), about 3 hours of work in total

| # | Priority | Item | Time |
| --- | --- | --- | --- |
| 1 | P0 | Open https://24b032029.freedev.app on desktop and phone in KK, RU and EN, check console and network, then set T-13 to PASS (or record the real problem) and add a screenshot | 15 min |
| 2 | P0 | Save the original vibe-coding chat as ai/exchange-01.md and put its initial prompt and first usable output into docs/evidence/ | 20 min |
| 3 | P0 | Complete the remaining real exchanges (testing, debugging, refactoring) and record them in ai/exchange-03..05.md | 45 min |
| 4 | P0 | Write docs/07_reflection.md, 400-600 words, from facts that really happened | 30 min |
| 5 | P0 | Add the tester's initials in docs/04_testing.md | 2 min |
| 6 | P0 | Rebuild submission/01_Report.pdf, 03_AI_Evidence.pdf and 05_presentation.pptx so they match the final md and csv files | 5 min |
| 7 | P0 | git push, create tag v1.0, push the tag, copy the full 40-character SHA from git rev-parse v1.0 | 10 min |
| 8 | P0 | Submit the form (Student ID, name, group, site URL, repo URL, SHA, platform) | 10 min |
| 9 | P1 | Fill docs/06_deployment.md: launch date, screenshots, the final commit SHA, hosting limitations you really observed | 10 min |
| 10 | P1 | Add the chat link to submission/02_Source.txt if one exists; delete or update submission/README.md | 5 min |
| 11 | P1 | Test in a second browser (Firefox or a phone browser), because T-12 covered only Edge | 15 min |
| 12 | P2 | Read the Kazakh text yourself (or ask a native reader) and fix mistakes | 20 min |
| 13 | P2 | Final check that the public repository has no secrets or private data, including the history | 5 min |

Do not edit docs/08_checkpoints.md unless a teacher checkpoint really took place. It currently says "Not recorded", which is the honest state.

## Output used
The comparison table (all guide minimums met) and the prioritized plan, which is the working task list for the rest of the day.

## Problems found
FR-03, FR-05..FR-08 and NFR-02..NFR-06 have no user story of their own (optional improvement, not a guide violation). Nothing in requirements.csv violates the guide.

## Changes made
No file in src/ or docs/ was changed in this exchange; the counts were verified with a short Python script over requirements.csv and tests.csv (9 FR, 6 NFR, 6 US, 10 AC, iterations 1 and 2, all AC covered by tests).

## Verification sources
docs/requirements.csv, docs/tests.csv, TSIS_01_Submission_Guide.pdf; Python check run on 2026-12-06.
