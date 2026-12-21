---

description: "Task list for the Craftline Studio agency website"
---

# Tasks: Craftline Studio Agency Website

**Input**: Design documents from `/specs/001-agency-website/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The spec does not request automated test suites, so there are no test tasks. Quality is enforced by
the zero-dependency quality gate (`scripts/check.mjs`, required by the constitution) and the manual
validation in `quickstart.md`.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1 to US5)
- Paths follow plan.md: website in `site/`, tooling in `scripts/` and `.github/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Repository layout and tooling

- [X] T001 Create the layout from plan.md (`site/assets/{css,js,img}`, `scripts/`, `.github/workflows/`) and a root `.gitignore` that excludes `.claude/settings.local.json`, `node_modules/` and OS files
- [X] T002 [P] Create `package.json` with `start` (`node scripts/serve.mjs`) and `check` (`node scripts/check.mjs`) scripts and no dependencies
- [X] T003 [P] Create the zero-dependency preview server in `scripts/serve.mjs` (serves `site/` on port 5173, correct MIME types, `404.html` with status 404, path-traversal guard) per research.md §10
- [X] T004 [P] Create the quality gate in `scripts/check.mjs` enforcing every item marked "(checked)" in contracts/ui-components.md: `lang="en"`, unique titles, meta descriptions of 50+ characters, exactly one `h1`, `main#main`, skip link, unique ids, resolvable ARIA references, internal links and anchors, no `href="#"`, identical primary navigation and correct `aria-current`
- [X] T005 [P] Create the deployment workflow in `.github/workflows/deploy.yml`: on push to `main` and manual dispatch, run `node scripts/check.mjs`, then upload `site/` and deploy to GitHub Pages (research.md §9)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Design system, scripts and the shared page shell that every story uses

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T006 Build the design system in `site/assets/css/styles.css`: light, dark and inverse token sets with AA-checked colours, reset, fluid type scale, layout primitives, buttons, tags, cards, avatars, FAQ, CTA band, breadcrumbs, prose, header, mobile menu, footer, motion and reduced-motion rules, forced-colours and print rules (Constitution I and IV)
- [X] T007 [P] Create the synchronous theme bootstrap in `site/assets/js/theme.js`: swap `no-js` for `js` and apply data-model.md Theme preference (`localStorage.theme` = `light` | `dark`, otherwise the OS preference) before first paint
- [X] T008 Create the core of `site/assets/js/main.js` per the hooks table in contracts/ui-components.md: header scroll state, mobile navigation (`aria-expanded`, `inert`, Escape, close on link), theme toggle that writes data-model.md Theme preference and follows OS changes while no choice is stored, scroll reveal gated by `.reveal-ready`, back-to-top visibility and footer year
- [X] T009 [P] Create brand assets `site/assets/img/favicon.svg` and `site/site.webmanifest`
- [X] T010 Write the shared page shell in `site/index.html` (head order, skip link, header with logo, primary navigation, theme toggle, menu toggle and CTA; footer with newsletter form markup per contracts/forms.md, three link columns, fictional-content notice, source link and wordmark; back-to-top link) as the reference copied into every other page

**Checkpoint**: Foundation ready; any page can now be built from the shell

---

## Phase 3: User Story 1 - First impression and navigation (Priority: P1) 🎯 MVP

**Goal**: A home page that explains the studio in seconds and proves its quality, inside the shared shell

**Independent Test**: quickstart.md › US1 (5-second test, section order, mobile menu, theme persistence, skip link)

- [X] T011 [US1] Build the hero in `site/index.html`: availability pill, headline with serif gradient accent, lead, "Start a project" and "See our work" actions, rating proof, and the decorative dashboard/phone mock-up (FR-011)
- [X] T012 [US1] Add the client marquee to `site/index.html` with the eight fictional clients from data-model.md Project.client (second group `aria-hidden` for the seamless loop)
- [X] T013 [US1] Add six service cards to `site/index.html` using data-model.md Service.id, Service.name and Service.summary, each linking to `services.html#{id}`
- [X] T014 [US1] Add featured work to `site/index.html` (Quorvia feature card linking to the case study, Velloro and Nimbrix cards) using data-model.md Project.categories and Project.result, with cover and art styles in `site/assets/css/styles.css`
- [X] T015 [US1] Add the four-step process, the stats band (data-model.md studio figures with `data-count` plus visually hidden final values), three testimonials (data-model.md Testimonial) and the closing CTA band to `site/index.html` (FR-012)
- [X] T016 [US1] Implement the count-up counters and the card spotlight effect in `site/assets/js/main.js` (FR-013)
- [X] T017 [US1] Add the home page title, description, Open Graph tags and JSON-LD `Organization` to `site/index.html` (FR-009)

**Checkpoint**: The home page works on its own: the MVP

---

## Phase 4: User Story 2 - Send a project enquiry (Priority: P2)

**Goal**: An accessible, honest enquiry form plus the footer newsletter signup

**Independent Test**: quickstart.md › US2 (empty submit, live error clearing, email check, 1,000-character cap, success and demo note, newsletter)

- [X] T018 [US2] Build `site/contact.html` from the shell: page hero, other contact methods (email with `data-copy`, studio location and hours, response time) and the "what happens next" steps (FR-021)
- [X] T019 [US2] Build the enquiry form in `site/contact.html` per contracts/forms.md with controls for data-model.md Enquiry.name, Enquiry.email, Enquiry.company, Enquiry.services, Enquiry.budget, Enquiry.timeline, Enquiry.details and Enquiry.consent, plus the error summary, success view and failure alert (FR-014)
- [X] T020 [US2] Implement the validator and submission flow in `site/assets/js/main.js` per contracts/forms.md: blur/change/input timing, `aria-invalid` and `is-invalid`, focused error summary with field links, busy state, demo and connected modes, failure alert that keeps input, and the Enquiry state transitions in data-model.md (FR-015 to FR-020)
- [X] T021 [US2] Implement the live character counter for data-model.md Enquiry.details and copy-to-clipboard in `site/assets/js/main.js` (FR-017, FR-021)
- [X] T022 [US2] Wire the footer newsletter (data-model.md NewsletterSignup.email) to the same validator with inline errors and a `role="status"` confirmation, including the demo-mode note (FR-022)

**Checkpoint**: US1 and US2 both work independently

---

## Phase 5: User Story 3 - Evaluate the studio's work (Priority: P3)

**Goal**: A filterable portfolio and one full case study

**Independent Test**: quickstart.md › US3 (filter counts 8/5/3/2/2 and announcement, complete case study)

- [X] T023 [US3] Build `site/work.html` from the shell: page hero, filter bar (`hidden` until scripts run) with counts, the Quorvia feature card and seven project cards whose `data-category` values come from data-model.md Project.categories, and an empty-state message (FR-023)
- [X] T024 [US3] Implement project filtering in `site/assets/js/main.js`: `aria-pressed`, `hidden`, the `aria-live` result text and the empty state (FR-024)
- [X] T025 [US3] Build `site/case-study.html` from the shell per data-model.md Case Study: breadcrumbs, facts, cover, challenge, three approach steps, four metrics, client quote, gallery and next-project link (FR-025)

**Checkpoint**: Portfolio and case study work independently

---

## Phase 6: User Story 4 - Understand services and pricing (Priority: P4)

**Goal**: Detailed services and transparent pricing

**Independent Test**: quickstart.md › US4 (quick links, FAQs, price toggle, scrollable comparison table)

- [X] T026 [P] [US4] Build `site/services.html` from the shell: hero with quick links, six service blocks with ids from data-model.md Service.id showing Service.inclusions, Service.deliverables, Service.timeline, Service.startingPrice and Service.idealClient, three engagement models, tools and a five-question FAQ (FR-026, FR-027)
- [X] T027 [P] [US4] Build `site/pricing.html` from the shell: per-project / monthly toggle (radio inputs + CSS `:has()`), three plans from data-model.md Plan, a comparison table with text alternatives for every icon, FAQ and a custom-quote CTA (FR-028)

**Checkpoint**: Services and pricing work independently

---

## Phase 7: User Story 5 - Get to know the team and policies (Priority: P5)

**Goal**: About, privacy and not-found pages

**Independent Test**: quickstart.md › US5 (about content, privacy statements, branded 404 on a nested path)

- [X] T028 [P] [US5] Build `site/about.html` from the shell: story, four values, studio figures, six team cards from data-model.md Team Member, milestone timeline and three open roles (FR-029)
- [X] T029 [P] [US5] Build `site/privacy.html` from the shell: what the forms collect, no cookies or analytics, theme stored locally, contact (FR-030)
- [X] T030 [P] [US5] Build `site/404.html` from the shell with the `<base>` script for nested paths and links to home, work and contact (FR-031)

**Checkpoint**: All user stories are independently functional

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Search, documentation, verification and publishing

- [X] T031 [P] Add `site/robots.txt` and `site/sitemap.xml` pointing at the GitHub Pages URL (research.md §11)
- [X] T032 [P] Write `README.md`: overview and live link, Spec Kit workflow and documents, run and check commands, how to customise content and tokens, how to connect the forms, deployment, fictional-content notice
- [X] T033 [P] Write `CLAUDE.md` with runtime guidance for coding agents, consistent with the constitution
- [X] T034 Run `node scripts/check.mjs` and fix every failure
- [X] T035 Run the quickstart.md validation in a browser (375/768/1280 px, both themes, keyboard, reduced motion, scripts off, form states) and fix what it finds
- [X] T036 Remove the temporary Sync Impact Report comment from `.specify/memory/constitution.md` before committing
- [ ] T037 Initialise git on `main`, create the public GitHub repository, push, switch Pages to GitHub Actions and confirm the site is live (FR-034, SC-008)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: no dependencies
- **Foundational (Phase 2)**: depends on Setup; blocks every user story (T010 depends on T006 to T009)
- **User stories (Phases 3 to 7)**: each depends only on Foundational; every page is built from the T010 shell
- **Polish (Phase 8)**: T034 and T035 need all pages; T037 needs T034 to pass

### User Story Dependencies

- **US1 (P1)**: after Foundational; no dependency on other stories
- **US2 (P2)**: after Foundational; the newsletter markup already ships in the shell (T010)
- **US3 (P3)**: after Foundational; the home page links to the case study but the pages stand alone
- **US4 (P4)**: after Foundational; home service cards link to anchors defined here (checked by T034)
- **US5 (P5)**: after Foundational; independent

### Within Each User Story

- Page markup before the behaviour that enhances it (for example T019 before T020, T023 before T024)
- Tasks editing `site/assets/js/main.js` (T016, T020, T021, T022, T024) are sequential with each other

### Parallel Opportunities

- Setup: T002 to T005 in parallel
- Foundational: T007 and T009 in parallel with T006
- After Foundational: page tasks in different files (T018, T023, T025, T026, T027, T028, T029, T030) can run in parallel
- Polish: T031, T032 and T033 in parallel

---

## Parallel Example: User Story 5

```bash
Task: "Build site/about.html from the shell (T028)"
Task: "Build site/privacy.html from the shell (T029)"
Task: "Build site/404.html from the shell (T030)"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational)
2. Complete Phase 3 (US1): the home page
3. **STOP and VALIDATE** with quickstart.md › US1, then deploy if ready

### Incremental Delivery

1. Setup + Foundational → shell ready
2. US1 home → validate → deploy (MVP)
3. US2 contact → validate → deploy
4. US3 work + case study → validate → deploy
5. US4 services + pricing → validate → deploy
6. US5 about, privacy, 404 → validate → deploy

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps each task to a user story for traceability
- Commit after each phase or logical group, directly on `main`
- Avoid: vague tasks, two tasks editing the same file at once, cross-story dependencies that break independence
