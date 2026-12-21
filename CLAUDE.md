# CLAUDE.md

Guidance for coding agents in this repository. The rules come from the project constitution
(`.specify/memory/constitution.md`). If anything here disagrees with it, the constitution wins.

## Project

Static marketing site for Craftline Studio, a fictional digital product studio.

- Source: `site/`.
- Hosting: GitHub Pages. `.github/workflows/deploy.yml` deploys on every push to `main`.
- Spec Kit feature documents: `specs/001-agency-website/`.
- Spec Kit skills: `.claude/skills/speckit-*`.

## Commands

- `node scripts/serve.mjs`: preview at http://localhost:5173.
- `node scripts/check.mjs`: must pass before every commit and push. CI runs it too, and a failure blocks deployment.

## Rules

- **Stack:**
  - Plain HTML, CSS and JavaScript only.
  - No frameworks, runtime libraries, npm dependencies or build step.
  - The only third party allowed is Google Fonts.
- **Budgets:**
  - CSS ≤ 80 KB and JavaScript ≤ 30 KB per page.
  - Make visuals with CSS or inline SVG.
- **Accessibility (WCAG 2.2 AA):**
  - Exactly one `h1` per page, and the skip link is the first element in `body`.
  - Use landmarks and keep focus visible.
  - Decorative SVGs get `aria-hidden="true"`.
  - Form errors are shown in text and linked to their fields.
  - Respect `prefers-reduced-motion`.
- **Progressive enhancement:**
  - Content and navigation must work without JavaScript.
  - Every script feature checks that its elements exist and fails silently when they don't.
  - Content may be hidden for an animation only under `.reveal-ready`, a class that `main.js` adds itself.
- **Design system:**
  - Use the CSS custom properties in `site/assets/css/styles.css`. Do not hard-code one-off values in the markup.
  - Check both themes at 375, 768 and 1280 px.
- **Shared shell:**
  - Every page has its own copy of the header and footer, so edit all pages together.
  - `check.mjs` compares the primary navigation across pages.
- **Content:**
  - No analytics or cookies.
  - All content is fictional, and the footer must say so.
  - Contact details use `.example` domains.
  - Forms must say "nothing was sent" in demo mode.
- **Workflow:**
  - Commit directly to `main` in small, focused commits.
  - Scope changes start in the spec (Spec Kit: specify → plan → tasks → implement).
