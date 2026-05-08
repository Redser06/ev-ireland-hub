# EV Ireland Hub

## Project Overview

EV Ireland Hub is an independent, consumer-first web application for the Irish electric vehicle market. Built overnight as a full-stack Next.js application.

## Tech Stack

- **Framework:** Next.js 16.2.6 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Charts:** recharts
- **AI:** Keyword-based chat MVP (OpenAI integration ready in API route)
- **Hosting:** Vercel-ready

## File Structure

```
app/
  page.tsx                    # Homepage
  layout.tsx                 # Root layout (Inter font, Navbar, Footer)
  globals.css               # Tailwind + custom tokens
  calculator/page.tsx        # Savings calculator
  ev-database/page.tsx        # EV list with filters
  ev-database/[slug]/         # Vehicle detail (SSG)
  market-tracker/page.tsx    # Charts + stats
  2020-vs-today/page.tsx     # Comparison timeline
  solar-ev/page.tsx          # Solar + EV calculator
  battery-lifecycle/page.tsx # Company directory
  ev-guide/page.tsx          # AI chat + FAQ
  api/chat/route.ts          # OpenAI streaming endpoint
  sitemap.ts                # Auto-generated sitemap
components/
  layout/Navbar.tsx
  layout/Footer.tsx
  ui/                        # shadcn components
content/
  data/
    vehicles.json            # 20 EV models (Irish market)
    market-data.json         # Monthly registration stats
    battery-companies.json   # European battery companies
lib/
  calculator.ts             # TCO calculation engine
  utils.ts                 # cn() helper
types/
  index.ts                  # Shared TypeScript types
```

## Key Features

1. **Savings Calculator** — Irish-specific TCO with fuel, electricity, maintenance, motor tax, tolls, SEAI grant
2. **EV Database** — 20 models with filters (price, range, body type), detail pages
3. **Market Tracker** — Bar charts, pie charts, cumulative line graph from SIMI data
4. **2020 vs Today** — Visual comparison of EV tech progression
5. **Solar + EV** — Roof-size calculator with payback period
6. **Battery Lifecycle** — European company directory
7. **AI EV Guide** — Keyword-matching chat with 6 pre-loaded FAQs

## Data Sources

- Vehicle specs: Manufacturer websites, SEAI grant list
- Market data: SIMI monthly registration statistics
- Battery companies: Public company data

## Architecture Decisions

- **Static JSON data** for MVP — zero database infra, fast builds
- **SSG for vehicle detail pages** — pre-rendered at build time for SEO
- **Edge runtime for API** — fast, scalable chat endpoint
- **No user auth** — anonymous calculator for fastest path to value
- **Text-only AI chat** — voice deferred to post-MVP

## Environment Variables

For AI chat to work with OpenAI:
```
OPENAI_API_KEY=sk-...
```

## Deployment

```bash
npm run build
# Deploy .next/ folder to Vercel, or:
vercel --prod
```

## Post-MVP Roadmap

- [ ] Connect real OpenAI streaming in ev-guide
- [ ] User accounts + saved calculations
- [ ] Charging map integration (ESB, EasyGo APIs)
- [ ] Newsletter / new model alerts
- [ ] Dealership referral engine
- [ ] Insurance comparison
- [ ] Used EV marketplace
- [ ] Community / forum
