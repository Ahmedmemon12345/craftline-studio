# Research: Craftline Studio Agency Website

**Phase 0 output for** [plan.md](./plan.md). The Technical Context had no open `NEEDS CLARIFICATION` items;
this file records each technology decision with its rationale and the alternatives considered.

## 1. Stack

- **Decision**: Plain HTML5, CSS and vanilla JavaScript, with no framework and no build step.
- **Rationale**: Chosen by the owner and required by Constitution II. Every file is deployed as written,
  nothing has to be installed to edit the site, and there are no dependencies to update or patch.
- **Alternatives considered**: Next.js + Tailwind (offered to the owner, declined; adds a build and Node
  toolchain); Astro or Eleventy (static output, but still a build step and npm dependencies).

## 2. Shared header and footer across nine pages

- **Decision**: Repeat the same static header and footer markup in every page. `scripts/check.mjs` verifies
  that the primary navigation is identical everywhere and that each page marks itself as current.
- **Rationale**: Works without JavaScript, is fully indexable, works from `file://`, and needs no tooling.
- **Alternatives considered**: Fetching partials with JavaScript (breaks with scripts off and on `file://`);
  a static site generator or templating build (violates the no-build rule).

## 3. Theme (light/dark)

- **Decision**: Colours are CSS custom properties swapped by a `data-theme` attribute on `<html>`. A
  synchronous 1 KB `theme.js` in `<head>` applies the stored choice, or the OS preference, before first
  paint. The toggle is a button with `aria-pressed`; changes cross-fade with the View Transitions API where
  supported. Without a manual choice the site follows OS changes live.
- **Rationale**: No flash of the wrong theme, no duplication of component styles, accessible toggle.
- **Alternatives considered**: `prefers-color-scheme` media queries only (no manual choice); duplicating
  rules per theme (heavier, error-prone); inline head script (equally fast but repeated in nine files).

## 4. Typography

- **Decision**: Plus Jakarta Sans (variable 400 to 800) for everything, Instrument Serif italic for accent
  words, loaded from Google Fonts with `preconnect` and `display=swap`; system font fallback stack.
- **Rationale**: A distinctive, premium editorial look at a small cost; text stays visible while fonts load.
- **Alternatives considered**: System fonts only (generic look); self-hosted fonts (more files to manage,
  marginal gain for this site).

## 5. Visuals and icons

- **Decision**: No photography. Hero mock-ups, project covers and team portraits are CSS/HTML illustrations
  (gradients, noise texture, mock UI made of elements, sized with container query units). Icons are inline
  SVG with `stroke="currentColor"` so they inherit theme colours.
- **Rationale**: Fast, crisp at any size, themeable, and free of licensing questions (spec assumption).
- **Alternatives considered**: Stock photos (heavy, licensing, look generic); an external SVG sprite
  (`<use href="icons.svg#…">` fails on `file://` in Chromium); icon fonts (accessibility and weight issues).

## 6. Motion

- **Decision**: Scroll reveals use `IntersectionObserver` to add `.is-visible`, which runs a CSS keyframe with
  `animation-fill-mode: backwards` so hover transforms keep working afterwards. Elements are only hidden once
  `main.js` adds `.reveal-ready` to `<html>`. Hero entrance, floating cards and the logo marquee are CSS-only.
  Everything is disabled under `prefers-reduced-motion: reduce`.
- **Rationale**: Satisfies Constitution I and III: content can never get stuck invisible, and motion is
  optional.
- **Alternatives considered**: Animation libraries (dependency); CSS scroll-driven animations (not yet in all
  target browsers).

## 7. Forms

- **Decision**: HTML carries native constraints (`required`, `type="email"`, `minlength`, `maxlength`). When
  JavaScript runs it sets `noValidate` and takes over with a custom validator: inline errors linked through
  `aria-describedby`, `aria-invalid`, and an error summary that receives focus (GOV.UK pattern). Submission
  goes to `data-endpoint` (any service that accepts `POST` of `FormData` with `Accept: application/json`,
  such as Formspree, Web3Forms or Getform) or, when empty, runs in demo mode that says nothing was sent.
  Without JavaScript the browser's own validation runs and the form's `mailto:` action opens the visitor's
  email app.
- **Rationale**: Accessible, honest (Constitution V) and connectable later without redesign.
- **Alternatives considered**: Native validation bubbles only (inconsistent, poor screen-reader support);
  building a backend (out of scope); a hosted embed (third-party request and styling limits).

## 8. Pricing toggle, filtering and FAQs

- **Decision**: Pricing uses two radio inputs and CSS `:has()` to swap prices (no JavaScript needed). Work
  filtering uses buttons with `aria-pressed`, toggles the `hidden` attribute and writes the result count to an
  `aria-live="polite"` region; the filter bar stays hidden without JavaScript. FAQs use native
  `<details>/<summary>`, animated with `::details-content` and `interpolate-size` where supported.
- **Rationale**: Native semantics first, smallest possible scripts, graceful fallback.
- **Alternatives considered**: Custom ARIA tabs/accordions (more code, more ways to get it wrong).

## 9. Hosting and deployment

- **Decision**: GitHub Pages fed by a GitHub Actions workflow on push to `main`: job 1 runs
  `node scripts/check.mjs`; job 2 uploads `site/` with `actions/upload-pages-artifact` and publishes with
  `actions/deploy-pages`. `404.html` sits at the site root; a tiny inline script sets a `<base>` so it also
  renders correctly for nested missing paths on the project sub-path.
- **Rationale**: Publishes only the website, gates deployment on the quality check and matches the owner's
  main-branch workflow.
- **Alternatives considered**: Branch deploy from the repository root (would also publish `specs/` and
  `.specify/` and cannot run the check); `/docs` folder deploy (confusing folder name, no check gate).

## 10. Quality gate and local preview

- **Decision**: Two zero-dependency Node scripts. `check.mjs` parses the pages with targeted regular
  expressions (the markup is first-party and consistent) and exits non-zero on any failure. `serve.mjs`
  serves `site/` on `http://localhost:5173` with correct MIME types and the 404 page.
- **Rationale**: No `npm install`, runs identically on the owner's machine and in CI.
- **Alternatives considered**: html-validate / pa11y / linkinator (npm dependencies); `npx serve` (downloads
  a package); Python's `http.server` (Python is not installed on the owner's machine).

## 11. Content and SEO

- **Decision**: English copy for a fictional Karachi studio serving global clients; disclosure in every footer;
  `hello@craftline.example` contact address; unique `<title>` and meta description per page; Open Graph
  tags; JSON-LD `Organization` on the home page; `sitemap.xml` and `robots.txt` pointing at the Pages URL.
- **Rationale**: Professional and realistic while staying honest (Constitution V) and searchable (FR-009).
- **Alternatives considered**: Lorem ipsum (looks unfinished); real-looking domains or phone numbers (could
  belong to someone).
