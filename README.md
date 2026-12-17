# CampusMind — Multi-page Institutional Website

This package replaces the previous one-page, section-anchor design with a true multi-page static website. Each main menu item and each CampusMind module opens its own HTML page.

## Page structure

- `index.html` — CampusMind overview and entry page
- `ecosystem.html` — ecosystem architecture and connected layers
- `modules.html` — module directory
- `modules/teaching-learning.html` — first operational module
- `modules/innovation.html` — dedicated innovation module page
- `modules/research.html` — dedicated research module page
- `modules/leadership.html` — dedicated leadership module page
- `modules/institutional-credibility.html` — dedicated institutional credibility module page
- `modules/institutional-intelligence.html` — cross-cutting intelligence layer page
- `institutional-value.html` — institution-level value
- `institutions.html` — institution showcase/directory, designed for approved institution records
- `foundation.html` — Rafts & Rivers, MIRA and IIAF
- `partnerships.html` — institutional adoption journey and enquiry routing
- `404.html` — not-found page

## Local preview

From this folder run:

```bash
python -m http.server 8080
```

Open `http://localhost:8080/index.html`. Do not preview a page by double-clicking it if the browser blocks local asset paths.

## Technology

Plain HTML, CSS and vanilla JavaScript. No build step, framework, npm install or database is required for the static version.

## Before launch

Read `DEVELOPER_HANDOFF.md` and `DEPLOYMENT_CHECKLIST.md`. Confirm the official page URLs, module release status, contact endpoint and approved institution profiles. The institution directory intentionally contains no invented institution names, logos, partnerships or outcomes.
