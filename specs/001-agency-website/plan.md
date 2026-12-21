# Implementation Plan: Craftline Studio Agency Website

**Branch**: `main` (spec directory `001-agency-website`) | **Date**: 2026-12-21 | **Spec**: [spec.md](./spec.md)

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Build the nine-page marketing website for the fictional Craftline Studio described in the spec: home,
services, work (with filtering), case study, about, pricing, contact (with a validated enquiry form),
privacy and not-found pages. The technical approach (see [research.md](./research.md)) is a static,
dependency-free site: semantic HTML pages, one CSS design system built on custom properties with light and
dark themes, a tiny synchronous theme bootstrap and one deferred vanilla JavaScript file for progressive
enhancements. Only the `site/` folder is published, to GitHub Pages, by a GitHub Actions workflow that first
runs a zero-dependency quality check on every push to `main`.

## Technical Context

**Language/Version**: HTML5; CSS with the 2024 baseline (custom properties, `:has()`, container queries,
`color-mix()`); JavaScript ES2017 without transpiling. Node.js 18+ only for local tooling (v26 on the
owner's machine).

**Primary Dependencies**: None at runtime. Web fonts from Google Fonts (Plus Jakarta Sans, Instrument Serif).

**Storage**: Browser `localStorage` key `theme` (`"light"` or `"dark"`) only. No server-side storage.

**Testing**: `node scripts/check.mjs` (internal links and anchors, one `h1`, unique titles, meta
descriptions, skip link, unique ids, ARIA references, shared navigation, no placeholder links) locally and in
CI; manual browser verification per [quickstart.md](./quickstart.md) (keyboard, both themes, reduced motion,
375/768/1280 px, form states); optional Lighthouse audit.

**Target Platform**: Last two versions of Chrome, Edge, Firefox and Safari on desktop and mobile; hosted on
GitHub Pages as a project site (`https://<user>.github.io/<repo>/`).

**Project Type**: Static multi-page marketing website.

**Performance Goals**: LCP < 2.5 s on 4G; Lighthouse Performance ≥ 90, Accessibility 100,
Best Practices ≥ 95, SEO 100; CSS ≤ 80 KB and JS ≤ 30 KB per page before compression.

**Constraints**: No frameworks or build step; progressive enhancement (works with JavaScript off);
WCAG 2.2 AA; no cookies or analytics; relative URLs only so the site works from a sub-path, any static host
and `file://`.

**Scale/Scope**: 9 pages, ~15 shared components, 6 services, 8 projects, 3 testimonials, 6 team leads,
3 plans, 2 forms.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | How this plan complies | Pre-research | Post-design |
|-----------|------------------------|--------------|-------------|
| I. Accessibility First | Landmarks, one `h1`, skip link, visible focus ring token, AA-checked colour tokens for both themes, error summary + inline errors ([contracts/forms.md](./contracts/forms.md)), reduced-motion overrides, decorative art `aria-hidden` | PASS | PASS |
| II. Lean & Fast by Default | Plain HTML/CSS/JS, no build; one stylesheet and two scripts; CSS/SVG illustrations instead of photos; only Google Fonts as third party | PASS | PASS |
| III. Progressive Enhancement | Every JS feature is feature-detected and element-guarded ([contracts/ui-components.md](./contracts/ui-components.md)); reveal hiding gated by `.reveal-ready`; pricing toggle is CSS-only; form falls back to native validation + `mailto:` | PASS | PASS |
| IV. One Design System | All values from tokens in `site/assets/css/styles.css`; shared header/footer markup identical on every page (enforced by `check.mjs`); light/dark token sets; mobile-first breakpoints 640/960/1024 px | PASS | PASS |
| V. Honest & Privacy-Respecting | No cookies/analytics; theme in `localStorage` only; fictional-content notice in every footer and README; `.example` contact domain; demo-mode messages state nothing was sent | PASS | PASS |
| Platform constraints | Website in `site/`; Pages deploy via Actions on `main`; zero-dependency Node scripts | PASS | PASS |
| Workflow & quality gates | Work on `main`; `check.mjs` runs locally and blocks deployment in CI; manual checklist in quickstart | PASS | PASS |

No violations, so Complexity Tracking stays empty.

## Project Structure

### Documentation (this feature)

```text
specs/001-agency-website/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output: decisions and alternatives
├── data-model.md        # Phase 1 output: content entities, validation, states
├── quickstart.md        # Phase 1 output: run + validation scenarios
├── contracts/
│   ├── forms.md          # Enquiry and newsletter form contract
│   └── ui-components.md  # Page skeleton, shared components, JS data-attribute hooks
├── checklists/
│   └── requirements.md  # Spec quality checklist (/speckit-specify)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
site/                          # Published as-is to GitHub Pages
├── index.html                 # Home (US1)
├── contact.html               # Contact + enquiry form (US2)
├── work.html                  # Portfolio + filtering (US3)
├── case-study.html            # Quorvia case study (US3)
├── services.html              # Services detail (US4)
├── pricing.html               # Plans, toggle, comparison (US4)
├── about.html                 # Story, values, team, timeline, roles (US5)
├── privacy.html               # Privacy notice (US5)
├── 404.html                   # Not found (US5)
├── robots.txt
├── sitemap.xml
├── site.webmanifest
└── assets/
    ├── css/styles.css         # Design tokens + every component
    ├── js/theme.js            # Synchronous theme bootstrap (prevents a flash of the wrong theme)
    ├── js/main.js             # Deferred progressive enhancements
    └── img/favicon.svg

scripts/
├── serve.mjs                  # Zero-dependency local preview server
└── check.mjs                  # Zero-dependency quality gate (local + CI)

.github/workflows/deploy.yml   # Run check, then deploy site/ to GitHub Pages on push to main
package.json                   # `npm start` / `npm run check` shortcuts; no dependencies
README.md                      # Overview, Spec Kit workflow, run, customise, deploy
CLAUDE.md                      # Runtime guidance for coding agents (constitution governance)
```

**Structure Decision**: A single static project. The deployable root `site/` is kept apart from tooling
(`scripts/`, `.github/`) and from Spec Kit documents (`specs/`, `.specify/`, `.claude/`), so only the
website is published and the repository stays easy to navigate.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations to justify.
