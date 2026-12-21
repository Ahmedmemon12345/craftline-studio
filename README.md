# Craftline Studio: agency website

A complete agency website for a fictional digital product studio. It was built with
[GitHub Spec Kit](https://github.com/github/spec-kit) (spec-driven development) using plain HTML, CSS and
JavaScript: no framework, no build step, no dependencies.

**Live site:** https://ahmedmemon12345.github.io/craftline-studio/

> **Demo content.** Craftline Studio and all its clients, people, testimonials, prices and figures are
> fictional. The forms run in demo mode and send nothing anywhere until you connect a form service.

## Highlights

- **9 pages:** home, services, work (with a category filter), a case study, about, pricing, contact, privacy and 404.
- **Light and dark themes:** follows the operating system and remembers a manual choice.
- **Responsive:** mobile-first, checked from 320 px phones to wide desktops.
- **Accessible (WCAG 2.2 AA):**
  - skip link, landmarks, visible focus and a keyboard-friendly mobile menu;
  - form errors announced in text and linked to their fields;
  - reduced-motion support and a pausable logo marquee.
- **Progressive enhancement:** every page's content and navigation work with JavaScript turned off.
- **Fast:** one stylesheet (about 77 KB, 15 KB gzipped), one script (about 18 KB), and no image downloads (visuals are CSS and inline SVG).
- **Private by default:** no cookies and no analytics. Only the theme choice is stored in `localStorage`.

## Built with Spec Kit

| Spec Kit step | Document |
|---------------|----------|
| Constitution (project principles) | [.specify/memory/constitution.md](.specify/memory/constitution.md) |
| Specification (user stories, requirements) | [spec.md](specs/001-agency-website/spec.md), [requirements checklist](specs/001-agency-website/checklists/requirements.md) |
| Plan | [plan.md](specs/001-agency-website/plan.md), [research.md](specs/001-agency-website/research.md), [data-model.md](specs/001-agency-website/data-model.md), [contracts/](specs/001-agency-website/contracts/) |
| Tasks | [tasks.md](specs/001-agency-website/tasks.md) |
| Validation | [quickstart.md](specs/001-agency-website/quickstart.md) |

The Spec Kit commands for Claude Code live in `.claude/skills/` (`/speckit-specify`, `/speckit-plan`,
`/speckit-tasks`, `/speckit-implement` and others).

## Run locally

Node.js 18 or newer is needed only for the preview server and the checks. There is nothing to install.

```bash
node scripts/serve.mjs    # preview at http://localhost:5173  (or: npm start)
node scripts/check.mjs    # automated quality checks          (or: npm run check)
```

You can also open `site/index.html` directly in a browser.

## Project structure

```text
site/                       The website, deployed as-is
  *.html                    9 pages
  assets/css/styles.css     Design tokens and all styles
  assets/js/theme.js        Applies the saved or OS theme before first paint
  assets/js/main.js         Menu, theme toggle, reveals, counters, filter, forms
scripts/serve.mjs           Zero-dependency local server
scripts/check.mjs           Checks links, anchors, headings, ids, ARIA and navigation consistency
specs/001-agency-website/   Spec Kit feature documents
.specify/                   Spec Kit constitution, templates and scripts
.github/workflows/          Check, then deploy to GitHub Pages
```

## Customise

- **Content:** edit the HTML pages in `site/`. Every page carries its own copy of the header and footer, so change
  them on every page. The check script fails if the navigation differs between pages.
- **Design tokens:** colours, fonts, spacing, radii, shadows and motion are CSS custom properties at the top of
  `site/assets/css/styles.css`, with light and dark values.
- **Contact details:** replace `hello@craftline.example` across the pages.
- **SEO:** keep titles, meta descriptions, `sitemap.xml`, `robots.txt` and the canonical and Open Graph URLs up to
  date, especially if you move to a custom domain.

## Connect the forms

The contact and newsletter forms stay in demo mode until they have an endpoint. To connect them:

1. Create a form at a form service, for example Formspree, Basin or Getform.
2. Set its URL as `data-endpoint` on the form. JavaScript uses this to send a `POST` with `Accept: application/json`.
3. Set the same URL as `action`, and remove `enctype="text/plain"`. That attribute only suits the `mailto:` fallback, which is what runs when JavaScript is off.

```html
<form class="form" id="contact-form" data-validate data-success="contact-success"
      data-endpoint="https://formspree.io/f/your-id" action="https://formspree.io/f/your-id" method="post">
```

Field names, messages and states are documented in [contracts/forms.md](specs/001-agency-website/contracts/forms.md).

## Deploy

Every push to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml):

1. The `check` job runs `node scripts/check.mjs`.
2. The `deploy` job then publishes the `site/` folder to GitHub Pages. For this, the repository needs Settings → Pages → Source set to "GitHub Actions".

**Vercel:** [vercel.json](vercel.json) tells Vercel to run the same check as its build step and to serve the `site/` folder. Importing the repository with the default settings is enough.
