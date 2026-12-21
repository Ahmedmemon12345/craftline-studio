# Contract: Page Skeleton, Shared Components and Script Hooks

The UI contract every page in `site/` follows. `scripts/check.mjs` enforces the parts marked **(checked)**.

## Page skeleton

```html
<!DOCTYPE html>
<html lang="en" class="no-js">                       <!-- (checked) lang="en" -->
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{Page} | Craftline Studio</title>            <!-- (checked) unique per page -->
  <meta name="description" content="{50+ chars}">     <!-- (checked) -->
  <meta name="theme-color" …> ×2 (light/dark)
  <meta property="og:…">  <meta name="twitter:card" content="summary">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="site.webmanifest">
  <link rel="preconnect" …> + Google Fonts stylesheet
  <link rel="stylesheet" href="assets/css/styles.css">
  <script src="assets/js/theme.js"></script>          <!-- sync: sets .js + data-theme before paint -->
  <script src="assets/js/main.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>   <!-- (checked) first focusable -->
  <header class="site-header" data-header>…</header>
  <main id="main" tabindex="-1">… exactly one <h1> …</main>   <!-- (checked) -->
  <footer class="site-footer theme-inverse">…</footer>
  <a class="back-to-top" href="#main" aria-label="Back to top" data-back-to-top>…</a>
</body>
</html>
```

All URLs are relative (`index.html`, `assets/...`) so the site works from a sub-path and from `file://`.
No `href="#"` placeholders **(checked)**. Every internal link and `#anchor` resolves **(checked)**.

## Shared components

| Component | Markup contract |
|-----------|-----------------|
| Header | `nav.primary-nav#site-nav[aria-label="Primary"]` holding `ul.nav-list` with links Services, Work, About, Pricing, Contact in that order **(checked: identical on every page)**, plus `li.nav-cta-item` (mobile only). The current page's link has `aria-current="page"`; the case study marks Work, privacy and 404 mark none. |
| Theme toggle | `button.icon-btn.theme-toggle[data-theme-toggle][aria-pressed][aria-label="Dark mode"]` with `.icon-moon` and `.icon-sun` SVGs. |
| Menu toggle | `button.icon-btn.nav-toggle[data-nav-toggle][aria-controls="site-nav"][aria-expanded="false"][aria-label="Open menu"]` with `.burger`. |
| Footer | Brand + newsletter form, three link columns (Studio, Services, More), fictional-content notice `.footer-note`, source link, decorative `.footer-wordmark[aria-hidden]`. |
| Buttons | `.btn` + `.btn--primary` / `--secondary` / `--ghost` / `--light` / `--outline-light`, sizes `--sm` / `--lg`. Arrow icons use `.icon-arrow`. |
| Cards | `.card` (+ `.card--hover`, `[data-spotlight]`), with `.card__icon`, `.card__title`, `.card__text`, `.card__link` (stretched link). |
| Project card | `article.project-card[data-category]` → `.project-cover.cover--{style}` (decorative art, `aria-hidden`) + `.project-card__body`. |
| FAQ | `div.faq` → `details.faq-item` → `summary` (+ `.faq-icon`) and `.faq-item__body`. |
| Decorative graphics | Every illustration and icon SVG is `aria-hidden="true"`. |

## Script hooks (`assets/js/main.js`)

Every feature looks up its hook and returns early when the hook is missing.

| Hook | Behaviour |
|------|-----------|
| `html.no-js` → `html.js` | Swapped by `theme.js`; CSS uses `.js` for the collapsible mobile menu. |
| `html.reveal-ready` | Added by `main.js` before observing; only then can `[data-reveal]` elements start hidden. |
| `[data-header]` | Gets `.is-scrolled` after 8 px of scroll. |
| `[data-nav-toggle]` | Toggles `html.nav-open`, `aria-expanded`, the label, and `inert` on `main`, `footer` and `[data-back-to-top]`; Escape closes and returns focus. |
| `[data-theme-toggle]` | Toggles `data-theme` on `<html>`, stores `localStorage.theme`, syncs `aria-pressed`. |
| `[data-reveal]` | Revealed on intersection; siblings are staggered by 90 ms (max 6 steps). |
| `[data-count]` (+ `data-decimals`) | Counts up from 0 on first view; the element is `aria-hidden` and a `.visually-hidden` twin holds the final text. |
| `[data-spotlight]` | Pointer position is written to `--mx` / `--my` for the hover glow (hover-capable devices only). |
| `[data-filter-group]` (`hidden` in HTML) | Shown by script; its `button[data-filter][data-label][aria-pressed]` buttons filter `[data-category]` items; result text goes to `[data-filter-status][aria-live="polite"]`; `[data-filter-empty]` shows when nothing matches. |
| `form[data-validate]` | See [forms.md](./forms.md). |
| `[data-char-count="{id}"]` | Live `n / max` counter for the control with that id. |
| `[data-copy="{text}"]` | Copies the text to the clipboard and briefly shows "Copied". |
| `[data-marquee-toggle][aria-controls][aria-pressed]` (`hidden` in HTML) | Shown by script; pauses and resumes the client-logo marquee (WCAG 2.2.2). Hidden when reduced motion is on, because the marquee is then static. |
| `[data-year]` | Filled with the current year. |
| `[data-back-to-top]` | Gets `.is-visible` after 700 px of scroll; links to `#main` so focus moves with the scroll. |
| `<base>` (404 page only) | `404.html` inserts a `<base>` so it works at any nested path; the script then rewrites in-page `#hash` links so the skip link still targets the current page. |
