---
id: 1
date: 2026-12-06
tool: Gemini
model: Gemini
stage: planning
---
## Prompt summary
Define the initial structure, required sections, trilingual support, and test/section markers for the KBTU personal website in TSIS #01. The wording of this prompt was suggested by the assistant earlier in the same session and sent by the author.

## Exact prompt
Build a clean, responsive personal website (HTML, CSS, vanilla JS) for a KBTU student portfolio using a structured vibe-coding approach.

Requirements:
1. Languages: Full support for Kazakh (kk), Russian (ru), and English (en) with instant switching from any view without losing context. Update <html lang="..."> on switch and ensure UTF-8 encoding.
2. Required test & structure markers:
   - Language buttons: data-testid="lang-kk", data-testid="lang-ru", data-testid="lang-en" (and data-testid="menu" if using a mobile menu toggle).
   - Content sections using data-section attributes: intro, education, subjects, activities, projects, plans, contact, privacy.
3. Content scope (use placeholders I will replace with truthful public info; do NOT include phone numbers, home address, grades, IDs/documents, or secrets):
   - intro: short introduction
   - education: KBTU, major, previous high school
   - subjects: completed subjects / learning portfolio
   - activities: hobbies, achievements, extracurriculars
   - projects: safe public projects/skills evidence
   - plans: future study or career plans
   - contact: safe contact links/method
   - privacy: short privacy statement
4. Layout & quality: Semantic HTML, clean modular CSS (style.css), separate i18n data/logic (i18n.js, app.js), mobile-first with zero horizontal overflow at 375px width, <meta charset="utf-8">, viewport meta, meaningful <title>, alt text on all images, and HTTPS-ready relative/safe asset paths only.

Start by briefly outlining the file/section plan, then provide complete code for src/index.html, src/css/style.css, src/js/i18n.js, and src/js/app.js.

## Complete response
Outlined a baseline structure under src/ (index.html, css/style.css, js/i18n.js, js/app.js), mapped the required data-section blocks and data-testid language controls, and provided initial starter code for trilingual switching with <html lang> updates and a mobile-first layout.

## Output used
Used the proposed layout under src/ (index.html, css/style.css, js/i18n.js, js/app.js), the required data-section attributes, and the data-testid language switchers as the starting scaffold.

## Problems found
The initial output used placeholder copy instead of verified personal details, needed full trilingual polishing across Kazakh, Russian, and English, and required follow-up checks for mobile width (375px) and automated/manual test criteria.

## Changes made
Replaced placeholders with accurate KBTU portfolio content and expanded translations and UI behavior in later iterations. The initial prompt is saved in `docs/evidence/initial_prompt.md` and the first committed version of the site in `docs/evidence/first_output.md` and `docs/evidence/first_output/`.

## Verification sources
Lesson 14 - Software Engineering - TSIS 01, TSIS #01 Submission Guide, repository files under src/ and docs/.