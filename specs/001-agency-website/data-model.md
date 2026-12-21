# Data Model: Craftline Studio Agency Website

**Phase 1 output for** [plan.md](./plan.md). The site has no database: these entities describe the content
written into the pages and the data handled by the two forms. All content is fictional (Constitution V).

## Content entities

### Service (services.html, home services grid)

| Field | Rules |
|-------|-------|
| `id` | Anchor id on the services page: `strategy`, `design`, `web`, `mobile`, `branding`, `growth` |
| `name`, `summary` | Required; summary ≤ 160 characters |
| `inclusions` | 5 items |
| `deliverables` | 3 to 5 short tags |
| `timeline`, `startingPrice`, `idealClient` | Required, shown in the fact card |

| id | Name | Timeline | Starting at | Best for |
|----|------|----------|-------------|----------|
| strategy | Product Strategy | 1–3 weeks | $3,500 | New products and pivots |
| design | UI/UX Design | 3–8 weeks | $6,000 | Products that must feel effortless |
| web | Web Development | 4–12 weeks | $8,000 | Marketing sites and web apps |
| mobile | Mobile Apps | 8–16 weeks | $15,000 | iOS and Android products |
| branding | Brand Identity | 3–6 weeks | $5,000 | New companies and rebrands |
| growth | Growth & SEO | Ongoing | $1,500 / month | Teams ready to scale traffic |

### Project (work.html, home featured work)

| Field | Rules |
|-------|-------|
| `client` | Required, unique |
| `categories` | One or more of `web`, `mobile`, `branding`, `ecommerce` (space-separated in `data-category`) |
| `summary` | One line |
| `result` | One measurable outcome |
| `cover` / `art` | Cover gradient class and illustration type |
| `caseStudy` | Optional link; only Quorvia has one in this version |

| Client | Industry | Categories | Summary | Key result | Cover / art |
|--------|----------|------------|---------|------------|-------------|
| Quorvia | Fintech | mobile web | Personal finance, finally made simple | +212% monthly active users | violet / phones (featured, case study) |
| Nimbrix | SaaS analytics | web | A data platform teams actually enjoy using | −41% time to insight | ocean / window |
| Velloro | Fashion e-commerce | web ecommerce | A headless storefront for a slow-fashion label | +38% conversion rate | sand / shop |
| Brimlow | Specialty coffee | branding | A warm, crafted identity for a coffee roaster | 3 new retail partners in 60 days | sunset / brand |
| Tavrix | Logistics | mobile | Real-time fleet tracking for 1,200 drivers | −27% late deliveries | ink / phones |
| Corvanta | Healthcare | web | Booking a doctor in under a minute | 4× online bookings | mint / window |
| Lunethra | Skincare | branding ecommerce | A skincare brand and store built to convert | $1.2M first-year revenue | rose / shop |
| Plumari | EdTech | web mobile | Learning that adapts to every student | 92% course completion | lime / window |

Filter counts (must match the filter buttons): All 8, Web 5, Mobile 3, Branding 2, E-commerce 2.

### Case Study (case-study.html)

Belongs to one Project (Quorvia). Fields: facts (client, industry, services, timeline 14 weeks, year 2025),
challenge, three approach steps (Research, Design, Build), four metrics (+212% monthly active users,
45 s onboarding (down from 3 min), 4.8★ app store rating, −63% support tickets), one quote (Testimonial
"Ayesha Khan"), two gallery visuals, next-project link.

### Testimonial (home)

| Person | Role, company | Rating | Placement |
|--------|---------------|--------|-----------|
| Ayesha Khan | Co-founder & CEO, Quorvia | 5 | Featured card; also the case study quote |
| Daniel Reyes | VP Product, Nimbrix | 5 | Card |
| Sara Malik | Founder, Velloro | 5 | Card |

### Team Member (about.html)

Name, role, one-line bio, initials portrait colour (`avatar--1` to `--6`): Hamza Siddiqui (Founder &
Creative Director), Mariam Qureshi (Head of Design), Omar Farooq (Head of Engineering), Zara Ahmed (Product
Strategist), Bilal Hussain (Lead Mobile Engineer), Hira Baig (Brand & Content Lead).

### Plan (pricing.html)

| Plan | Project price | Monthly retainer | Highlight |
|------|---------------|------------------|-----------|
| Launch | $4,900 | $1,900 / month | no |
| Growth | $12,500 | $4,500 / month | yes ("Most popular") |
| Scale | Custom | Custom | no |

### Studio figures (home stats, about)

140+ products shipped · 4.9/5 average client rating · 18 countries · 9 years (founded 2017).

## Form entities

### Enquiry (contact.html)

Field contract and messages: [contracts/forms.md](./contracts/forms.md).

| Field (`name`) | Type | Required | Validation |
|----------------|------|----------|------------|
| `name` | text | yes | 2–80 characters after trimming |
| `email` | email | yes | `local@domain.tld` shape |
| `company` | text | no | ≤ 100 characters |
| `services` | checkbox group | yes | ≥ 1 of `website`, `web-app`, `mobile-app`, `ui-ux`, `branding`, `growth` |
| `budget` | radio group | yes | one of `under-5k`, `5k-15k`, `15k-50k`, `50k-plus` |
| `timeline` | select | no | one of `asap`, `1-3-months`, `3-6-months`, `flexible` or empty |
| `details` | textarea | yes | 20–1,000 characters after trimming |
| `consent` | checkbox | yes | must be checked |

**State transitions**

```text
Idle ──type──▶ Editing ──submit──▶ Invalid (summary focused, fields marked)
                  ▲                    │ fix fields (errors clear live)
                  └────────────────────┘
Editing ──submit (valid)──▶ Submitting (button busy, re-submit blocked)
Submitting ──2xx or demo──▶ Success (form hidden, confirmation focused)  [terminal]
Submitting ──error──▶ Failed (alert shown, input kept) ──edit/submit──▶ Submitting
```

### Newsletter Signup (footer of every page)

| Field (`name`) | Type | Required | Validation |
|----------------|------|----------|------------|
| `email` | email | yes | `local@domain.tld` shape |

States: Idle → Invalid (inline error) → Submitting → Success (inline status; field cleared).

## Device state

### Theme preference

| Key | Values | Set by |
|-----|--------|--------|
| `localStorage["theme"]` | `"light"`, `"dark"` or absent | Theme toggle only |

```text
System (absent: follows OS, updates live) ──toggle──▶ Manual light/dark (stored) ──toggle──▶ the other theme
```
