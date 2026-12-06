# Initial prompt (exact)

Tool: Gemini, 2026-12-06. Same text as the "Exact prompt" section of `ai/exchange-01.md`.

```text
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
```
