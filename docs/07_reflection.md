# Reflection (400-600 words)

## From first prompt to launch
I started the wrong way. My first prompt was one large message: I attached the assignment files, added facts about myself and told the AI assistant to build the site. It worked, and I quickly had a three-language personal website. But I had not written requirements, a design or constraints myself, so the assistant decided the structure (one page, one dictionary file for all text) and I wrote the requirements, diagrams and tests afterwards to match it. The course asks for the opposite order, and I understood that only later.

For the rest of the project I worked in a more controlled way. On 6 December I gave the assistant concrete context (the repository, the requirements, the rules in AGENTS.md and the submission guide) and one narrow task at a time: check the requirements against the guide and plan the remaining work, write automated tests, find the causes of defects, refactor, and review the code. Between the first version and the launch the site gained a Content-Security-Policy, a base64 favicon, better keyboard behaviour of the mobile menu and a fuller no-JavaScript notice. The test table was repaired, and the code in app.js lost its duplicated parts without changing what the page renders.

## What I verified
I did the manual checks myself: I switched KK, RU and EN, opened the site in Edge at mobile width, tried the menu and the links, and ran Lighthouse for accessibility (score 100). A friend (K. D.) opened the site on his own phone, found the education section and switched to Kazakh without help. The automated Playwright tests cover AC-01 to AC-08 in three languages at 1280 px and 375 px; I also broke the site on purpose once to confirm that the tests really fail. I compared the rendered page before and after the refactoring and it was identical. I checked that no phone number, address, grades or secrets are in the repository, and that the facts about my education, courses and achievements are ones I supplied.

During the review I also found real defects in my own work: a test marked PASS without evidence, a CSV file saved in the wrong format and a screenshot taken at the wrong width with browser translation on. I corrected them or marked them honestly instead of hiding them.

## Remaining limitations
The text is rendered by JavaScript, so without it only a short notice is shown. The automated tests run in Chromium on a local server, not in Firefox, Safari or on the hosted site. The Kazakh and Russian texts have not been checked by a second reader. I cannot show the record of my very first generation in full, and I did not have any recorded teacher checkpoints to report, so I left that part empty rather than invent it.

## Next improvement
I would write the requirements and the design myself before any generation, and keep every exchange from the start. Then I would add more real projects to the site, ask a native speaker to read the Kazakh text, run the tests against the public URL in Firefox and on a phone, and add a user story for each functional requirement.
