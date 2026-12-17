# DEVELOPER HANDOFF — CAMPUSMIND MULTI-PAGE WEBSITE

## 1. What is being changed

The earlier deliverable was a single long page. Its menu items used `#section` anchors, so clicking Ecosystem, Teaching & Learning, Institutional Value or Our Foundation merely scrolled within the same document.

**This package changes the information architecture.** Every primary menu destination is a separate HTML page. Each CampusMind module also has its own detailed page. The navigation, module cards, page sidebars and footer link between pages.

This is a public-facing institutional website, not the CampusMind application/backend.

## 2. Recommended deployment

Preferred directory URL: `https://raftsandrivers.com/campusmind/`

Upload the contents of this package into a dedicated `campusmind` directory under the Rafts & Rivers website document root. The expected landing page is:

`https://raftsandrivers.com/campusmind/index.html`

If the organisation prefers a legacy URL such as `/campusmind.html`, configure a server-side redirect from that URL to `/campusmind/`. Do not flatten the site into a single page and do not replace the main Rafts & Rivers website.

Do not deploy this package over the root of `adshakti.in`. That remains the current Teaching & Learning implementation reference and must not be overwritten.

## 3. Page inventory and purpose

| Page | Purpose |
|---|---|
| `index.html` | Main CampusMind overview and navigation hub |
| `ecosystem.html` | Institutional architecture and connected layers |
| `modules.html` | Directory of all module pages |
| `modules/teaching-learning.html` | Detailed first operational module |
| `modules/innovation.html` | Innovation capability area |
| `modules/research.html` | Research capability area |
| `modules/leadership.html` | Leadership capability area |
| `modules/institutional-credibility.html` | Evidence, identity and trust |
| `modules/institutional-intelligence.html` | Cross-cutting intelligence layer |
| `institutional-value.html` | Institutional benefits and use cases |
| `institutions.html` | Showcase of institutions and modules adopted |
| `foundation.html` | Rafts & Rivers, MIRA and IIAF |
| `partnerships.html` | Adoption journey and institutional enquiry |

## 4. Navigation requirements

The navigation is page-based, not anchor-based. Do not replace these links with in-page IDs. The developer should preserve the separate page structure when integrating the site into a CMS.

The shared navigation and footer are repeated in each HTML file. If the site is moved to a CMS, convert these repeated elements into reusable header/footer templates while retaining each page's distinct URL and content.

The Modules navigation contains a dropdown to each detailed module page. On mobile, the menu toggle opens the navigation. Confirm keyboard accessibility and touch behaviour.

## 5. Module scope and product-status accuracy

The source material supports the following positioning:

- **Teaching & Learning** is the current operational focus.
- **Innovation, Research, Leadership and Institutional Credibility** are distinct CampusMind module areas.
- **Institutional Intelligence** is the cross-cutting intelligence layer.
- The source material does not establish that every non-Teaching & Learning module is released or deployed.

The package therefore provides a dedicated page for each module, but labels the other module pages as ecosystem module areas with release status to be confirmed. This is deliberate. Before launch, the product owner must confirm the actual availability/status of each module and update the status labels. Do not claim that a module is live, fully functional, generally available or already adopted unless verified.

The module pages describe intended scope and use cases. They are not a substitute for final product specifications. The product owner should approve all detailed feature descriptions before publication.

## 6. Institution showcase — required functionality

`institutions.html` is a dedicated page, not a section on the home page. It currently contains an explicit empty state rather than fabricated examples. It must be connected to an approved CMS or institution dataset before any institutional profile is shown.

### Suggested institution record fields

- `institution_name` — official approved name
- `slug` — unique URL-safe identifier
- `logo_url` — approved logo asset
- `institution_type` — university, college, school or other approved category
- `city`, `state`, `country`
- `official_website`
- `short_profile` — approved institutional description
- `partnership_status` — only approved status values
- `modules_adopted` — array of exact CampusMind module IDs
- `module_scope` — what is included for each adopted module
- `departments_or_cohorts` — optional, approved scope
- `implementation_stage` — discovery, pilot, active implementation, expanded, completed (use only agreed definitions)
- `start_date` and `last_updated`
- `milestones` — dated, verified activities
- `approved_metrics` — metric name, value, period, definition and approval
- `testimonial` — quote, named speaker, designation and written permission
- `case_study_url` — optional detailed story
- `publication_approval` — explicit permission to publish
- `featured` — editorial flag

### Institution profile page

When records are available, each institution should have a dedicated page, for example:

`institutions/approved-institution-slug.html`

Each profile should clearly show:
1. Institution name, location and approved identity.
2. The exact modules adopted (not all CampusMind modules by default).
3. Module scope and implementation stage.
4. Departments, programmes or cohorts involved, if approved.
5. Verified milestones and evidence.
6. Approved testimonials or outcomes.
7. A clear date when the profile was last reviewed.

### Governance

- Do not invent or assume any participating institution.
- Do not publish an institution's logo, name, partnership status, testimonial, data or outcome without written approval.
- Do not imply that interest, a meeting or a pilot discussion means adoption.
- Separate current modules from planned modules in every profile.
- Define who can create, approve, update and retire profiles.
- Keep an audit trail of changes and approvals.

The static package has no CMS or backend. The developer must implement the CMS/data connection and admin workflow if the team wants to add institutions without editing HTML manually.

## 7. Related Rafts & Rivers links

The package currently links to the following destinations, based on the supplied prior handoff:

- Rafts & Rivers: `https://raftsandrivers.com/`
- MIRA: `https://miraedu.org/`
- IIAF: `https://raftsandrivers.com/iiaf.html`
- Rafts & Rivers contact: `https://raftsandrivers.com/contact.html`
- Current CampusMind Teaching & Learning implementation: `https://adshakti.in/`

The developer must test each destination and confirm it is the current approved canonical URL. MIRA and IIAF are complementary initiatives in the wider Rafts & Rivers ecosystem; they are not CampusMind submodules.

## 8. Current application link

The current implementation link is intentionally described as the current Teaching & Learning implementation. It must not be presented as the entire CampusMind ecosystem. It points to `https://adshakti.in/` and opens externally.

Do not modify the `adshakti.in` app, database, login, APIs or deployment as part of this website work.

## 9. Enquiry form / CRM

The partnerships page currently routes visitors to the existing Rafts & Rivers contact page. It does not display a fake form that pretends to submit.

If a dedicated CampusMind enquiry form is required, the developer must:
1. Confirm the approved recipient and CRM/form endpoint.
2. Implement server-side validation and sanitisation.
3. Add spam protection and rate limiting.
4. Provide clear success and error messages.
5. Store and transmit data only to approved systems.
6. Add a privacy notice and retention policy.
7. Never put API keys, credentials or CRM secrets in front-end JavaScript.

## 10. Design system

The existing Rafts & Rivers theme is intentionally retained:
- White header/navigation.
- Deep midnight navy hero and dark content areas.
- Warm ivory/off-white content sections.
- Burnt orange emphasis and primary calls to action.
- Teal-green secondary accent.
- Elegant serif headings and clean sans-serif body text.
- Spacious editorial/institutional layout and subtle circular watermark treatment.

The existing CSS is retained and extended for page heroes, side navigation, module cards, institution profiles, footer and responsive layouts. Do not replace it with a generic SaaS template or introduce unrelated colours.

## 11. Technical notes

- Static HTML, CSS and vanilla JavaScript.
- Shared assets in `assets/css`, `assets/js` and `assets/img`.
- `config.js` centralises public URLs and integration placeholders. It must not contain secrets.
- `campusmind.js` handles mobile navigation, header scroll state, year display, FAQ/filter hooks.
- Google Fonts loads DM Sans and Playfair Display. System fallbacks remain in the CSS.
- `sitemap.xml` and `robots.txt` are starter files; update their URLs to match final production routing.
- Each page should have a unique title and description.
- Set canonical URLs correctly after deciding the final path.
- Add Open Graph metadata and a reviewed share image before launch.
- Add every published page to the main Rafts & Rivers sitemap if that is the site's canonical sitemap.

## 12. Deployment procedure

1. Back up the current Rafts & Rivers website.
2. Confirm the hosting document root and whether the CMS can serve a subdirectory of static HTML pages.
3. Upload the full package contents into `/campusmind/`, preserving the `modules/` and `assets/` folders.
4. Confirm that `index.html` loads at `/campusmind/`.
5. Test every internal page link and external destination.
6. Configure canonical URLs and sitemap location.
7. Connect the institution directory to approved CMS/data, or leave the empty state visible until records are approved.
8. Configure the enquiry route if a dedicated form is added.
9. Purge cache/CDN.
10. Test desktop, tablet and mobile.

## 13. Acceptance checklist

- [ ] Each primary navigation item opens a separate page URL.
- [ ] Each module card opens its own detailed page.
- [ ] No primary menu item relies on `#section` scrolling.
- [ ] Header and footer links work from root pages and nested module pages.
- [ ] Mobile menu opens and closes.
- [ ] No horizontal overflow at 360px, 390px, 768px, 1024px and desktop widths.
- [ ] All images, CSS and JavaScript load from nested module pages.
- [ ] All external destinations are verified.
- [ ] Module release status has written product-owner approval.
- [ ] Institution profiles are real, approved and permissioned.
- [ ] Institution module lists reflect only modules actually adopted.
- [ ] No fabricated testimonials, metrics, institution names or outcomes.
- [ ] Contact/enquiry route works and does not falsely report success.
- [ ] Canonical URLs, sitemap and SEO metadata are correct.
- [ ] No console errors, broken links, 404s or mixed content.
- [ ] Existing Rafts & Rivers pages and the `adshakti.in` application remain unaffected.

## 14. Final direction

The intended outcome is an elaborated CampusMind website with a true multi-page structure—not one long page with anchor links. Keep the visual identity already approved. Expand the content within each dedicated page, preserve the distinct CampusMind module areas, provide a real institution showcase, and make Rafts & Rivers, MIRA and IIAF accessible through clear links in the footer and Foundation page.
