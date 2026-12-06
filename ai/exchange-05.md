---
id: 5
date: 2026-12-06
tool: Claude (claude.ai, agent session with file and shell tools)
model: Claude Sonnet 5.5 (configured model claude-sonnet-5-5; the serving model may differ)
stage: refactoring
---
## Prompt summary
Find repeated or awkward code in app.js, propose a small behavior-preserving refactoring, apply it and run tests/site.spec.js. The wording of this prompt was suggested by the assistant earlier in the same session and sent unchanged by the author.

## Exact prompt
Context: src/js/app.js and src/js/i18n.js, with the rules in AGENTS.md (all text only in i18n.js, identical keys in every language). Task: find repeated or awkward code in app.js and propose a small refactoring that keeps behavior unchanged. If nothing needs improving, say so. After the changes, run tests/site.spec.js.

## Complete response
I read `src/js/app.js` and `src/js/i18n.js`. `i18n.js` is only data (three dictionaries with the same 47 keys), so there was nothing to refactor there. In `app.js` I found three small things worth improving and made a small change; behavior is unchanged.

**What I found**

1. `renderSubjects` and `renderList` did the same job (empty the list, create one `li` per item, append it) with different `li` contents. The code was duplicated.
2. The two loops in `setLang` that apply `data-i18n` and `data-i18n-aria` were the same loop written twice (select elements, read the key, skip if the key is missing, apply).
3. The helper function parameter was called `el` inside those loops, which would clash with a helper of that name, so the loops needed a rename anyway.

**What I changed (only `src/js/app.js`, 20 lines added, 25 removed)**

- New helper `el(tag, text)` creates an element with text.
- `renderList(id, items, build)` is now the single list renderer; subjects pass a builder that returns an `h3` and a `p`, achievements pass a text node.
- New helper `translateAll(attr, t, apply)` replaces the two duplicated loops.
- `renderSubjects` was removed. The rules in AGENTS.md are unchanged: all text is still only in `i18n.js`, and no keys were touched.

**How I checked that behavior did not change**

- Before the change I saved the complete rendered page (`document.documentElement.outerHTML` plus the saved `localStorage` language) for KK, RU and EN at 1280 px and 375 px. After the change I saved the same six snapshots. They are identical.
- `node --test tests/site.spec.js`: 23 passed, 0 failed.
- `docs/evidence/check_site.js` passed, and `node --check` reports no syntax errors.

**What I deliberately did not change.** If a translation key is missing, `translateAll` silently leaves the element empty, as the old code did. Changing that would alter behavior; the parity of keys is guaranteed by the dictionaries having 47 keys each and by the AC-01..03 tests. The Escape handler and the language buttons code are fine as they are.

This is a small improvement, not a large one: the file is shorter and has no duplicated rendering code, but the site looks and works exactly as before.

## Output used
The refactored src/js/app.js (helpers el, renderList and translateAll).

## Problems found
Duplicated list rendering and duplicated translation loops in app.js. A first version of the achievements builder was clumsy and was simplified before any test or snapshot comparison was run.

## Changes made
src/js/app.js only: 20 lines added, 25 removed. No change to i18n.js, index.html or the CSS.

## Verification sources
Rendered DOM snapshots before and after (6 cases: kk, ru, en at 1280 px and 375 px) are identical; `node --test tests/site.spec.js` gives 23 pass, 0 fail; `node docs/evidence/check_site.js src/index.html` exits 0; `node --check src/js/app.js` is clean.
