# Design Doc: EV Ireland Hub

**Status:** DRAFT  
**Date:** 2026-05-08  
**Author:** Claude Code (CEO Review + Product Manager synthesis)  
**Journey:** New Product — Full Lifecycle  

---

## 1. Problem Statement

Ireland's EV transition is accelerating (government target: ~1M EVs by 2030), yet there is **no independent, consumer-first knowledge hub** for the Irish market. Existing information is fragmented across:

- Manufacturer/dealership websites (biased, incomplete model ranges)
- Media articles (ephemeral, not structured)
- Social media/YouTube reviews (entertaining but not decision-grade)
- SEAI (government incentives info only)

**The gap:** A trusted, central place where Irish consumers can compare vehicles, calculate true total cost of ownership, understand charging infrastructure, track market availability, and see the environmental/tech trajectory of the industry.

---

## 2. Target Audiences

### 2A. EV Enthusiasts & Owners (Primary — Engagement & Retention)
- **Profile:** Already own an EV or are deeply interested in the sector
- **Needs:**
  - What's new / coming soon to Ireland vs. other markets (UK, EU, global)
  - Sales data — what's actually selling well in Ireland
  - Battery lifecycle: repurposing, refurbishment, second-life companies
  - Solar PV + EV integration ("free" charging)
  - Emerging tech trends (solid state, V2G, autonomous)
  - Community / discussion
- **Value:** Depth, accuracy, timeliness, exclusivity of data

### 2B. Petrol/Diesel Owners — "The Curious" (Primary — Acquisition & Conversion)
- **Profile:** Drive ICE vehicle, range anxiety, cost concerns, reliability doubts
- **Needs:**
  - **Savings calculator:** KM driven, fuel cost, maintenance, toll discounts, motor tax, home charging cost vs. public charging
  - Range reassurance: real-world Irish range data (weather, motorway, urban)
  - Reliability: warranty data, common issues by model
  - Choice overview: what's available in Ireland *right now*, at what price (incl. grants)
  - Tech progression narrative: "2020 vs 2026" — how fast things have improved
  - Solar PV potential: can I get to near-zero running cost?
- **Value:** Trust, simplicity, fear reduction, confidence to switch

### 2C. Future Commercial Partners (Tertiary — Monetisation)
- Dealerships, insurers, energy companies, solar installers
- **Needs:** Qualified leads, content placement, data insights
- **Value:** Highly targeted, intent-rich audience

---

## 3. Core Features

### MVP (Shippable Overnight)

| # | Feature | Audience | Description |
|---|---------|----------|-------------|
| 1 | **Savings Calculator** | Curious ICE owners | Input: annual KM, fuel type, home electricity rate, public charging mix. Output: annual savings, 5-year TCO, break-even point. Include Irish-specifics: motor tax, toll discounts (M50), SEAI grant, home charger grant. |
| 2 | **EV Database (Ireland)** | Both | All EVs available for purchase in Ireland. Specs: range (WLTP + real-world est.), price (incl. grant), charging speed, battery size, delivery wait times. Filter: price, range, body type, brand, availability. |
| 3 | **Market Tracker** | Enthusiasts | Monthly registration data (from SIMI / CSO). What's selling. Market share trends. New model announcements. |
| 4 | **2020 vs Today** | Curious ICE owners | Visual comparison of range, choice, charging speed, price — 2020 baseline vs 2026. Narrative: "The tech moved fast." |
| 5 | **Solar + EV Guide** | Both | Explainer content: how home solar + battery + EV works in Ireland. ROI calc. Feed-in tariff vs. self-consumption. |
| 6 | **AI Avatar Explainer** | Curious ICE owners | Friendly AI avatar walks anxious buyers through concepts. Address objections conversationally. |
| 7 | **Battery Lifecycle Hub** | Enthusiasts | Companies doing battery repurposing, refurbishment, second-life storage in Ireland/EU. |
| 8 | **Basic Content Engine** | Both | Articles, explainers, FAQs. Structured data. SEO-optimized. |

### Post-MVP (Deferred)

| Feature | Description | Deferred Rationale |
|---------|-------------|---------------------|
| Dealership referral engine | Lead-gen to Irish dealers, commission model | Requires legal/commercial groundwork, CRM integration |
| User accounts & saved configs | Save calculator inputs, wishlists, alerts | Adds auth/privacy complexity; not required for value delivery |
| Community / forum | User discussions, ownership experiences | Moderation overhead; can bootstrap with Reddit/Discord links |
| Charging map live data | Real-time availability, pricing | Data source contracts (ECars, EasyGo, etc.) |
| Insurance comparison | EV-specific insurance quotes | Partner integration heavy |
| Used EV marketplace | Secondary market listings | Trust/safety complexity |
| Newsletter / alerts | New model alerts, price drops | Email infrastructure, GDPR consent management |

---

## 4. User Journeys

### Journey A: The Anxious ICE Owner
1. Lands on homepage via Google search ("electric car savings Ireland")
2. Sees headline: "How much could you save?"
3. Clicks into **Savings Calculator**
4. Inputs: current car, annual KM, home charging yes/no
5. Sees: annual fuel savings €X, maintenance savings €Y, total 5-year savings €Z
6. CTA: "See which EVs fit your budget" → EV Database filtered by their price range
7. Browses 3-4 vehicles, checks real-world range estimates
8. CTA: "Still unsure? Talk to our EV guide" → AI Avatar
9. Avatar addresses their specific objections ("What if I forget to charge?")
10. CTA: "Sign up for alerts when new models arrive" → Email capture

### Journey B: The EV Enthusiast
1. Lands on Market Tracker (bookmarked)
2. Checks monthly registration data — "Tesla Model Y still #1"
3. Clicks "Global Models Not Yet in Ireland" — sees BYD Sealion 7, Hyundai Ioniq 9, etc.
4. Reads Battery Lifecycle Hub — finds Irish company doing second-life storage
5. Checks Solar + EV Guide — runs ROI numbers for their own home
6. Shares article to WhatsApp / Twitter

---

## 5. Information Architecture

```
/
├── Home
│   ├── Hero: Savings Calculator (prominent)
│   ├── Quick stats: "EVs registered this month", "Models available"
│   └── Latest articles
├── Savings Calculator (dedicated page, also embeddable on Home)
├── EV Database
│   ├── List view (filters)
│   └── Detail view (specs, range, price, reviews, availability)
├── Market Tracker
│   ├── Monthly registrations
│   ├── Top models
│   └── Trends & charts
├── Insights
│   ├── 2020 vs Today
│   ├── Solar + EV Guide
│   ├── Battery Lifecycle
│   └── EV Explainers (FAQ)
├── AI EV Guide (avatar interface)
└── About / Contact
```

---

## 6. Data Sources & Feasibility

| Data Need | Source | Availability | Effort |
|-----------|--------|--------------|--------|
| Vehicle specs (Ireland) | Manufacturer websites, SEAI grant list | Public | Medium |
| Registration data | SIMI (Society of the Irish Motor Industry) monthly stats | Public PDFs | Low (scraping / manual) |
| Fuel prices | AA Ireland fuel prices | Public | Low |
| Electricity rates | SEAI / Electric Ireland / Energia rates | Public | Low |
| Real-world range | EV Database (ev-database.org) API or scraping | Third-party | Medium |
| Charging costs | ESB eCars, EasyGo, Ionity pricing | Public | Low |
| Solar irradiance / ROI | SEAI solar calculator, BER data | Public | Medium |

---

## 7. Tech Stack Recommendation

| Layer | Recommendation | Rationale |
|-------|----------------|-----------|
| Frontend | Next.js 14+ (App Router) + React + TypeScript | SSR for SEO, file-based routing, excellent DX |
| Styling | Tailwind CSS + shadcn/ui | Rapid UI development, accessible components |
| AI Avatar | Vercel AI SDK + ElevenLabs (voice) or text-only avatars | Conversational interface, can start text-only |
| Backend / DB | Supabase (PostgreSQL + Auth + Edge Functions) | Irish/EU data residency, rapid setup, generous free tier |
| Hosting | Vercel | Edge network, ISR, excellent Next.js integration |
| Analytics | Plausible or Fathom (privacy-focused) | GDPR-friendly, no cookie banner needed |
| CMS | MDX-based content (local files) or Sanity | MDX for MVP speed, Sanity if content team scales |

---

## 8. Monetisation Path

| Phase | Mechanism | Timeline |
|-------|-----------|----------|
| 0 — Now | None. Build audience and trust. | Launch |
| 1 | Affiliate links (energy suppliers, home charger installers, solar providers) | 3-6 months |
| 2 | Sponsored content / native ads from manufacturers (clearly labelled) | 6-12 months |
| 3 | Dealership lead referral (CPL or commission) | 12+ months |
| 4 | Data insights / market reports (B2B) | 12+ months |

---

## 9. Key Metrics

| Metric | Target (M3) | Measurement |
|--------|-------------|-------------|
| Monthly visitors | 10,000 | Plausible |
| Calculator completions | 2,000/mo | Event tracking |
| EV DB detail views | 5,000/mo | Page views |
| Newsletter signups | 500/mo | Conversion rate |
| Organic search traffic | 60% of total | SEO health |
| Core Web Vitals | All green | Lighthouse |

---

## 10. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Data accuracy (prices, specs) | High | Clear "last updated" dates, user feedback mechanism, manual audit quarterly |
| SIMI data not machine-readable | Medium | Manual extraction monthly + open a data request |
| SEAI grant rules change | Medium | External link to SEAI official source; don't hardcode |
| Competitor launches similar product | Low | First-mover advantage in Ireland; execute fast |
| AI avatar hallucinations | Medium | RAG over curated content; clear disclaimers |

---

## 11. Compliance Notes

- **Privacy:** No user accounts at MVP = minimal PII. Calculator inputs can be anonymous. Analytics uses privacy-first tool (no cookies).
- **Accessibility:** WCAG 2.2 AA target. Calculator must be keyboard-navigable.
- **Content:** AI-generated content must be reviewed for accuracy. Disclaimers on all financial projections ("estimates only").

---

## 12. Open Questions

1. Do we want user accounts for saved calculations, or stay anonymous for MVP?
2. Should the AI avatar be text-only (chat) or voice-enabled (more complex)?
3. What's the desired brand name? ("EV Ireland Hub" is a working title)
4. Do we want to include PHEVs (plug-in hybrids) in the database, or BEV-only?
5. Any existing relationships with dealerships, energy companies, or media to leverage?

---

**Next Step:** Engineering architecture review (`/plan-eng-review`) to lock the stack and data model, then design review (`/plan-design-review`) for UX flows.
