# Quickstart & Validation Guide: Craftline Studio Agency Website

How to run the site and prove each user story works. Data and copy: [data-model.md](./data-model.md);
behaviour contracts: [contracts/](./contracts/).

## Prerequisites

- Any modern browser. The pages also open directly from disk (`site/index.html`).
- Optional: Node.js 18+ for the preview server and the automated check. Nothing to install with npm.

## Run

```powershell
node scripts/serve.mjs          # or: npm start   → http://localhost:5173
node scripts/check.mjs          # or: npm run check → exits 0 when every page passes
```

Expected: the server prints `Craftline Studio site running at http://localhost:5173`; the check prints one
`✓` line per page and `All checks passed`.

## Validation scenarios

Run each in a desktop browser and in a 375 px wide window (device toolbar), in light and dark appearance.

### US1: First impression and navigation

1. Open `/`. Headline, explanation, "Start a project" and "See our work" are visible without scrolling.
2. Scroll: client names → six services → three projects → four-step process → four figures (they count up
   once) → three testimonials → closing call to action.
3. At 375 px open the menu: links fill the screen, the page behind does not scroll, Tab stays in the header,
   Escape closes the menu and returns focus to the menu button.
4. Toggle the theme, reload and open another page: the choice persists. Clear `localStorage` and switch the OS
   theme: the site follows it.
5. Press Tab once on any page: "Skip to content" appears; Enter moves focus to the main content.

### US2: Send a project enquiry

1. On `/contact.html` press "Send enquiry" with the form empty: the error summary lists six problems and
   receives focus; each field shows its own message.
2. Click "Enter your name." in the summary: focus moves to the name field. Type a name: the error disappears.
3. Type `sara@` in Email and Tab away: "Enter a valid email address, like name@company.com."
4. Paste 1,200 characters into project details: input stops at 1,000 and the counter shows `1000 / 1000` in
   the danger colour.
5. Complete the form validly and submit: the button shows a spinner, then the confirmation appears with the
   visitor's first name and the demo-mode note, and receives focus.
6. In the footer, subscribe with `bad` (inline error), then `name@company.com` (inline thanks + demo note).

### US3: Evaluate the work

1. On `/work.html` eight projects are listed. Choose Mobile: 3 remain and "Showing 3 projects in Mobile" is
   announced; Web → 5, Branding → 2, E-commerce → 2, All → 8.
2. Open the Quorvia case study: facts, challenge, three approach steps, four metrics, quote, two visuals and
   the next-project link are present.

### US4: Services and pricing

1. On `/services.html` choose "Mobile Apps" in the quick links: the page scrolls to that service and shows
   its inclusions, deliverables, timeline, starting price and ideal client.
2. Open and close each FAQ independently.
3. On `/pricing.html` switch to "Monthly retainer": prices change to $1,900 / $4,500 / Custom; switch back.
4. At 375 px the comparison table scrolls sideways inside its box; the page itself does not.

### US5: Team, privacy and not found

1. `/about.html` shows story, four values, six team leads, the timeline and three open roles.
2. `/privacy.html` states that no cookies or analytics are used and only the theme is stored.
3. Open `/does-not-exist/` on the preview server: the branded 404 page renders with working links.

### Cross-cutting checks

- **No JavaScript** (DevTools → disable JavaScript): every page's content and navigation are visible; the
  menu shows as a wrapped list; no filter bar; form uses browser validation.
- **Reduced motion** (DevTools → Rendering → `prefers-reduced-motion: reduce`): no entrance animations, no
  floating cards, counters show final values, logos are a static list.
- **Widths**: 375, 768 and 1280 px have no sideways scrolling.
- **Lighthouse** (mobile): Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100.

## Deployment check

After pushing to `main`, the "Deploy site to GitHub Pages" workflow runs `check` then `deploy`. Within five
minutes the site is live at `https://<user>.github.io/<repo>/`.
