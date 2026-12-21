# Feature Specification: Craftline Studio Agency Website

**Feature Branch**: `main` (no feature branch; the owner works directly on `main`. Spec directory: `001-agency-website`)

**Created**: 2026-12-21

**Status**: Draft

**Input**: User description: "Speckit kay mutabiq ik complete website bana do best professional UI/UX kay sath" (Build one complete website according to Spec Kit, with the best professional UI/UX.) The owner left the subject of the site open, chose a public repository with a free public web address, and asked for all work on the main branch.

## User Scenarios & Testing *(mandatory)*

The site presents **Craftline Studio**, a fictional digital product studio in Karachi that designs and
builds websites, apps and brands for clients worldwide. Visitors are mainly founders, product leads and
marketing managers deciding whether to hire the studio.

### User Story 1 - First impression and navigation (Priority: P1)

A prospective client arrives on the home page from a link or search result. Within a few seconds they
understand what the studio does, see proof that it is good at it (client names, featured work, numbers,
testimonials) and can move to any part of the site or straight to "Start a project", on any device.

**Why this priority**: The home page and the shared header and footer are the front door. Without them no
other page can be reached, and a weak first impression loses the visitor before anything else matters.

**Independent Test**: Open the home page on a phone and on a desktop. A first-time tester can say what the
studio offers and point to the "Start a project" action within 5 seconds, can reach every page from the
header or footer, and can switch between light and dark appearance.

**Acceptance Scenarios**:

1. **Given** a first-time visitor on the home page, **When** the page loads, **Then** the headline, a one-sentence explanation and the "Start a project" and "See our work" actions are visible without scrolling on phones and desktops.
2. **Given** a visitor scrolling the home page, **When** they move down, **Then** they see client names, six services, three featured projects, a four-step process, four key figures, three testimonials and a closing call to action, in that order.
3. **Given** a visitor on a phone, **When** they open the menu, **Then** all main pages and "Start a project" are listed, the page behind cannot be scrolled or tabbed into, and pressing Escape or choosing a link closes the menu.
4. **Given** a visitor on any page, **When** they look at the navigation, **Then** the current page is clearly marked.
5. **Given** a visitor whose device is set to dark mode, **When** they first open the site, **Then** it appears in dark mode; **When** they switch to light mode, **Then** that choice is kept on every page and on later visits from the same device.

---

### User Story 2 - Send a project enquiry (Priority: P2)

A visitor who is ready to talk fills in a short enquiry form describing their project, budget and timeline.
If they make a mistake they are told exactly what to fix. After sending, they see a clear confirmation of
what happens next. Visitors who only want updates can join the newsletter from any page.

**Why this priority**: Enquiries are how the studio wins work; this is the site's main conversion.

**Independent Test**: On the contact page, submit the empty form, fix each reported problem one by one,
then submit valid details and confirm the success message appears and explains next steps.

**Acceptance Scenarios**:

1. **Given** the contact form is empty, **When** the visitor submits it, **Then** a summary listing every problem appears at the top and receives focus, and each problem field shows its own message.
2. **Given** a field is marked as wrong, **When** the visitor corrects it, **Then** that field's message disappears immediately.
3. **Given** an email address without a domain (for example "sara@"), **When** the visitor leaves the field, **Then** they are asked for a valid email address with an example.
4. **Given** the visitor is typing project details, **When** the text grows, **Then** a live count shows how many of the 1,000 allowed characters are used, and typing stops at the limit.
5. **Given** all required details are valid, **When** the visitor submits, **Then** the button shows that sending is in progress, and the form is replaced by a confirmation with next steps that receives focus.
6. **Given** no form service has been connected yet, **When** the confirmation appears, **Then** it states plainly that this is a demo and nothing was sent.
7. **Given** sending fails, **When** the error is shown, **Then** everything the visitor typed is kept and an email alternative is offered.
8. **Given** a visitor in the footer of any page, **When** they enter a valid email in the newsletter field and subscribe, **Then** an inline confirmation appears; an invalid address shows an inline error instead.

---

### User Story 3 - Evaluate the studio's work (Priority: P3)

A visitor wants evidence before getting in touch. They browse the portfolio, narrow it to the kind of
project they need, and read one full case study that explains the challenge, approach and measurable
results.

**Why this priority**: Portfolio quality is the strongest reason clients choose a studio, but visitors can
still enquire without it.

**Independent Test**: On the work page, choose each category filter and confirm the right projects and the
matching count are shown; open the case study and read it from start to finish.

**Acceptance Scenarios**:

1. **Given** the work page, **When** it loads, **Then** eight projects are listed, each with client name, category tags, a one-line summary and one key result.
2. **Given** the visitor selects "Mobile", **When** the list updates, **Then** only mobile projects remain, the selected filter is marked, and the new count ("Showing 3 projects in Mobile") is announced to screen-reader users.
3. **Given** the featured project, **When** the visitor opens its case study, **Then** they see project facts (client, industry, services, timeline, year), the challenge, a three-step approach, four result metrics, a client quote, visuals and a link to more work.

---

### User Story 4 - Understand services and pricing (Priority: P4)

A visitor comparing studios wants to know exactly what is offered, how engagements work and roughly what
it costs, so they can decide whether to enquire and with what budget.

**Why this priority**: Clear scope and pricing pre-qualify leads and build trust, but are secondary to
seeing the work and being able to enquire.

**Independent Test**: From the services page, jump to any service and read its inclusions, timeline and
starting price; on the pricing page, switch between per-project and monthly prices and compare plans.

**Acceptance Scenarios**:

1. **Given** the services page, **When** the visitor picks a service from the quick links at the top, **Then** the page moves to that service, which lists what is included, deliverables, typical timeline, starting price and who it is best for.
2. **Given** the services page, **When** the visitor scrolls on, **Then** they see three engagement models, the tools the studio uses, and at least five frequently asked questions that open and close individually.
3. **Given** the pricing page, **When** the visitor switches from "Per project" to "Monthly retainer", **Then** every plan shows its monthly price instead, and switching back restores project prices.
4. **Given** the pricing page, **When** the visitor reaches the comparison table, **Then** features are compared across the three plans with included and not-included states that do not rely on colour alone, and on phones the table can be scrolled sideways without breaking the page.

---

### User Story 5 - Get to know the team and policies (Priority: P5)

A visitor wants to know who they would work with, what the studio values, and how their data is treated.
Job seekers want to see open roles. Anyone who follows a broken link should be helped back on track.

**Why this priority**: Builds trust and supports hiring, but the site is useful without it.

**Independent Test**: Read the about page from top to bottom, open the privacy page from the footer and the
contact form, and visit a made-up address to see the not-found page.

**Acceptance Scenarios**:

1. **Given** the about page, **When** the visitor reads it, **Then** they see the studio story, four values, six team leads with roles and short bios, a timeline of milestones and three open roles with a way to apply.
2. **Given** the privacy page, **When** the visitor reads it, **Then** it explains what the forms collect, that no cookies or analytics are used, and that only the appearance choice is stored on their device.
3. **Given** an address that does not exist on the site, **When** the visitor opens it, **Then** a branded not-found page offers links to the home, work and contact pages.

---

### Edge Cases

- **Scripts disabled or failing to load**: all text, images and navigation remain visible and usable; the mobile menu shows as a simple list; the form falls back to the browser's own checks and to the visitor's email app.
- **Reduced motion preference**: entrance animations, floating elements, counters and scrolling logos are turned off; the logos are shown as a static list.
- **Very small (320 px) and very large (2560 px) screens**: no sideways scrolling on small screens; content keeps a readable maximum width on large screens.
- **Fonts fail to load**: the site falls back to system fonts without layout breakage.
- **Device appearance changes while browsing**: the site follows the change unless the visitor has made a manual choice.
- **Double submission**: the submit button cannot be pressed again while a submission is in progress.
- **Very long or pasted text**: project details are capped at 1,000 characters; names and emails wrap without breaking the layout.
- **A filter with no matching projects**: a short "no projects in this category yet" message is shown instead of an empty area.
- **High-contrast / forced-colour modes**: buttons, cards and form controls keep visible borders.
- **Printing a page**: navigation, footer and decorative visuals are left out of the printout.

## Requirements *(mandatory)*

### Functional Requirements

**Site-wide**

- **FR-001**: The site MUST consist of these pages: Home, Services, Work, Case Study, About, Pricing, Contact, Privacy and Not Found.
- **FR-002**: Every page MUST share one header (logo linking home; links to Services, Work, About, Pricing and Contact; an appearance switch; a "Start a project" action) and one footer (site links, newsletter signup, fictional-content notice, link to the public source code).
- **FR-003**: The navigation MUST mark the current page and, on small screens, collapse into a menu that can be opened and closed with touch, mouse and keyboard; while open, focus MUST stay within the header and Escape MUST close it.
- **FR-004**: Visitors MUST be able to switch between light and dark appearance; the default MUST follow the device setting and a manual choice MUST persist across pages and visits on that device.
- **FR-005**: Every page MUST be fully operable by keyboard, start with a "Skip to content" link, show a visible focus indicator and meet WCAG 2.2 Level AA.
- **FR-006**: All content and navigation MUST remain available when scripts are disabled.
- **FR-007**: Motion MUST be subtle and MUST be turned off when the visitor's device requests reduced motion.
- **FR-008**: Layouts MUST adapt from 320 px phones to large desktops without sideways scrolling.
- **FR-009**: Every page MUST have a unique title and description suitable for search results and link previews.
- **FR-010**: A "back to top" control MUST appear once the visitor has scrolled well down a page.

**Home (US1)**

- **FR-011**: The home page MUST state the studio's value proposition above the fold with a primary "Start a project" action and a secondary "See our work" action.
- **FR-012**: The home page MUST present, in order: client names, six services, three featured projects, a four-step process, four key figures, three testimonials and a closing call to action.
- **FR-013**: Key figures MUST count up once when they first come into view, unless reduced motion is requested, and MUST be read correctly by screen readers at all times.

**Contact and lead capture (US2)**

- **FR-014**: The contact page MUST offer an enquiry form collecting name, email, company (optional), services needed (one or more of six), budget range (one of four), timeline (optional) and project details, plus agreement to the privacy notice.
- **FR-015**: On submission the form MUST list every problem in a summary at the top, move focus to that summary, link each listed problem to its field, and show a specific message beside each problem field.
- **FR-016**: A field's error message MUST disappear as soon as the problem is fixed.
- **FR-017**: Project details MUST be at least 20 and at most 1,000 characters, with a visible live character count.
- **FR-018**: While sending, the submit button MUST show progress and MUST NOT accept another press.
- **FR-019**: After a successful submission the form MUST be replaced by a confirmation describing the next steps; when no form service is connected, the confirmation MUST say that nothing was sent.
- **FR-020**: If sending fails, the visitor's input MUST be kept and an error with an email alternative MUST be shown.
- **FR-021**: The contact page MUST also show other ways to get in touch (email with a copy button, studio location and hours, expected response time) and the steps that follow an enquiry.
- **FR-022**: The footer newsletter signup MUST validate the email address and confirm or report errors inline, following the same honesty rule as FR-019.

**Work (US3)**

- **FR-023**: The work page MUST list eight projects, each with client name, category tags, a one-line summary and a key result; the flagship project MUST link to its case study.
- **FR-024**: Visitors MUST be able to filter projects by All, Web, Mobile, Branding and E-commerce; the active filter MUST be indicated and the number of shown projects MUST be displayed and announced to assistive technology.
- **FR-025**: The case study page MUST present project facts, challenge, a three-step approach, four result metrics, a client quote, supporting visuals and a link onward to more work.

**Services and pricing (US4)**

- **FR-026**: The services page MUST describe six services, each with a summary, what is included, deliverables, typical timeline, starting price and ideal client, reachable from quick links at the top of the page.
- **FR-027**: The services page MUST describe three engagement models, list the tools used and answer at least five frequently asked questions in panels that open and close individually.
- **FR-028**: The pricing page MUST present three plans with a switch between per-project and monthly-retainer prices, a comparison table, frequently asked questions and an invitation to request a custom quote.

**About, privacy and not found (US5)**

- **FR-029**: The about page MUST present the studio story, four values, six team leads, a milestone timeline and three open roles with a way to apply.
- **FR-030**: The privacy page MUST explain what the forms collect, that no cookies or analytics are used, and that only the appearance choice is stored on the visitor's device.
- **FR-031**: Unknown addresses MUST show a branded not-found page with links back to key pages.

**Trust and publishing**

- **FR-032**: Every page MUST state that Craftline Studio and all clients, people, testimonials, prices and figures are fictional demo content.
- **FR-033**: The site MUST NOT use cookies, analytics or tracking of any kind.
- **FR-034**: The site MUST be available at a public web address that updates automatically whenever changes are saved to the main branch of its public repository.

### Key Entities

- **Service**: an offering of the studio: name, summary, inclusions, deliverables, typical timeline, starting price, ideal client.
- **Project**: a portfolio item: client name, one or more categories, summary, key result, visual style; may have a case study.
- **Case Study**: the long-form story of one project: facts, challenge, approach steps, result metrics, quote.
- **Testimonial**: a client quote with person, role, company and rating.
- **Team Member**: a studio lead: name, role, short bio.
- **Plan**: a pricing package: name, audience, project price, monthly price, included features, highlight flag.
- **Enquiry**: a message from a prospective client: name, email, company, services, budget, timeline, details, consent.
- **Newsletter Signup**: an email address that wants studio updates.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a 5-second test, at least 4 out of 5 first-time visitors can say what the studio does and point to the "Start a project" action.
- **SC-002**: A visitor can complete and submit the enquiry form, including fixing one mistake, in under 2 minutes.
- **SC-003**: 100% of pages can be operated end to end with a keyboard alone and pass an automated accessibility audit with zero serious issues.
- **SC-004**: On a typical 4G phone connection, each page shows its main content in under 2.5 seconds and scores at least 90 for performance and 100 for accessibility in standard page-quality audits.
- **SC-005**: The site has zero broken internal links or missing in-page anchors.
- **SC-006**: Every page displays correctly, without sideways scrolling, at 375 px, 768 px and 1280 px widths in both light and dark appearance.
- **SC-007**: With scripts disabled, 100% of page content can still be read and every page can still be reached.
- **SC-008**: A change saved to the main branch is visible on the public website within 5 minutes.

## Assumptions

- The owner did not name a business, so the site presents a fictional digital product studio ("Craftline Studio", Karachi) as a polished, reusable template. All names, clients, testimonials, prices and figures are placeholders and are disclosed as fictional.
- Site content is in English for an international audience; other languages are out of scope for this version.
- There is no content management system or admin area; content is edited directly in the pages.
- No form service is connected in this version. Forms run in an honest demo mode and can be connected to a third-party form service later without redesign.
- Out of scope: online payments, user accounts, a blog, a custom domain and real client logos or photography.
- Visuals are illustrations made for the site (no stock photography), keeping pages fast and free of licensing concerns.
- Prices are shown in US dollars.
- Contact details use a reserved example domain until real details are provided.
- The site is published with free static hosting connected to the public repository.
