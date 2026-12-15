* This is a documentation repo for Anthropic Claude Certifications. To provide resources to prepare developers for passing the exams.
* It will be mostly navigated in Github so README.md files must be clear and concise.
* An agent can modify this file to add new rules if nesesary.
* Keep a single README.md at the root. Per-certification content (facts, domains, links) lives in `site/catalog.js` and is shown by the portal (`npm start`).
* Practice exams live in `exams/<certification>/<name>.js` and run in the shared engine at `site/exam/`. Each file sets `id`, `name`, `kind` and `source`. After adding, removing or renaming one, run `npm run index` to regenerate `exams/index.js` (never edit it by hand).
* Exam kinds: `mock` must match the official exam guide's question count and time limit exactly; `samples` (official guide questions) and `practice` (shorter sets) use the real exam's pace, 120 minutes divided by the official question count, per question.
* Each question gets a source label from `site/trust.js`: official (Anthropic guide samples), cited (links to Anthropic or MCP docs) or uncited. Don't call community questions "verified" unless their answers have actually been checked against the docs. Community exams need at least 70% cited questions; `npm run index` fails otherwise.
* Never use real exam content or "dumps". Questions come from Anthropic's published samples, original community practice material, or are written from the exam guide and docs.
* Keep the portal dependency-free: plain HTML/CSS/JS and Node built-ins only, so it also works as static files (e.g. GitHub Pages).
* All tmp content used by agents can be placed in .cache/ since its a gitignored dir.
