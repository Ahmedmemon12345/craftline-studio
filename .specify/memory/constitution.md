# Craftline Studio Website Constitution

## Core Principles

### I. Accessibility First (NON-NEGOTIABLE)

- Every page MUST meet WCAG 2.2 Level AA: text contrast of at least 4.5:1 (3:1 for large text
  and UI boundaries), visible focus on every interactive element, and full keyboard operation.
- Pages MUST use semantic landmarks (`header`, `nav`, `main`, `footer`), exactly one `h1`, a
  logical heading order, and a "Skip to content" link as the first focusable element.
- Decorative graphics MUST be hidden from assistive technology; meaningful graphics MUST have a
  text alternative.
- Motion MUST respect `prefers-reduced-motion`; nothing may flash or auto-play sound.
- Form errors MUST be announced in text (never by colour alone) and linked to their fields.

Rationale: a studio that sells product craft must prove it on its own site, and accessible
sites rank, convert and age better.

### II. Lean & Fast by Default

- The site MUST be plain HTML, CSS and JavaScript with no frameworks, no runtime libraries and
  no build step. Any file in `site/` is deployed as written.
- Budgets per page (excluding web fonts): CSS ≤ 80 KB, JavaScript ≤ 30 KB, zero images heavier
  than 200 KB. Visuals SHOULD be CSS or inline SVG.
- Lighthouse targets on a mid-range mobile profile: Performance ≥ 90, Accessibility 100,
  Best Practices ≥ 95, SEO 100.
- Third-party requests are limited to Google Fonts. Adding any other dependency requires a
  constitution amendment.

Rationale: speed is a feature, and zero dependencies means nothing to update, patch or break.

### III. Progressive Enhancement

- All content and navigation MUST be readable and usable with JavaScript disabled.
- JavaScript MUST only enhance: theme switching, the mobile menu, scroll reveals, counters,
  project filtering, form validation and copy-to-clipboard.
- Every script feature MUST check that its elements exist and fail silently when they do not;
  content hidden for an animation MUST be hidden only after the script confirms it can reveal it.

Rationale: the site must never be blank or broken because a script failed to load.

### IV. One Design System

- Colours, type, spacing, radii, shadows and motion MUST come from the CSS custom properties
  in `site/assets/css/styles.css`; hard-coded one-off values are not allowed in page markup.
- Light and dark themes are both first-class: every component MUST be checked in both.
  The default follows the operating system, and a manual choice is remembered on the device.
- Layouts MUST be mobile-first and verified at 375 px, 768 px and 1280 px widths with no
  horizontal scrolling.
- Shared components (header, footer, buttons, cards, forms) MUST look and behave identically
  on every page.

Rationale: consistency is what makes an interface feel professional and trustworthy.

### V. Honest & Privacy-Respecting Content

- The site MUST NOT use analytics, tracking pixels or cookies. The only thing stored on the
  device is the theme preference (`localStorage`).
- Craftline Studio and all clients, people, testimonials, prices and figures are fictional demo
  content. This MUST be disclosed in the footer of every page and in the README.
- Contact details MUST use reserved example domains (`.example`) until real details are added.
- Forms MUST tell the truth about what happened: without a configured endpoint they MUST say
  that nothing was sent.

Rationale: a public demo must never mislead a real visitor or collect data it does not need.

## Technology & Platform Constraints

- Source of the website lives in `site/`; Spec Kit documents live in `specs/` and `.specify/`.
- Hosting is GitHub Pages, deployed by GitHub Actions on every push to `main`.
- Supported browsers: the last two versions of Chrome, Edge, Firefox and Safari (desktop and
  mobile). Modern CSS (custom properties, `:has()`, container queries, `color-mix()`) is
  allowed; features beyond that set MUST degrade gracefully.
- Fonts: Plus Jakarta Sans and Instrument Serif from Google Fonts with `display=swap` and a
  system font fallback.
- Node.js is used only for local tooling (`scripts/`), and those scripts MUST have zero npm
  dependencies.

## Development Workflow & Quality Gates

- Work follows Spec Kit: constitution → specify → plan → tasks → implement. Changes to scope
  start with the spec, not the code.
- All work is committed directly to the `main` branch in small, focused commits with clear
  messages; no long-lived feature branches.
- Before every push, `node scripts/check.mjs` MUST pass (valid internal links and anchors,
  one `h1` per page, unique titles, meta descriptions, skip link, unique ids, and valid ARIA
  references). The GitHub Actions workflow runs the same check and blocks deployment on failure.
- Before a release, a manual pass MUST cover: keyboard-only navigation, both themes, reduced
  motion, the three reference widths and the contact form's error and success states.

## Governance

- This constitution supersedes other practices for this repository. Every implementation plan
  MUST include a Constitution Check that passes before research and again after design.
- Amendments are made by editing this file in a commit that explains the change, bumps the
  version and updates dependent documents in the same commit.
- Versioning follows semantic versioning: MAJOR for removing or redefining a principle, MINOR
  for adding a principle or materially expanding guidance, PATCH for clarifications.
- Any deviation MUST be recorded in the plan's Complexity Tracking table with the reason and
  the simpler alternative that was rejected.
- Runtime guidance for coding agents lives in `CLAUDE.md` and MUST stay consistent with this
  document.

**Version**: 1.0.0 | **Ratified**: 2026-12-21 | **Last Amended**: 2026-12-21
