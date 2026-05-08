# Engineering Architecture: EV Ireland Hub

**Status:** LOCKED  
**Date:** 2026-05-08  
**Stack:** Next.js 14 (App Router) + TypeScript + Tailwind + shadcn/ui  

---

## 1. Stack Decisions

| Concern | Choice | Rationale |
|---------|--------|-----------|
| Framework | Next.js 14 App Router | SSR/SSG for SEO, file routing, edge-ready |
| Language | TypeScript | Type safety, DX, maintainability |
| Styling | Tailwind CSS + shadcn/ui | Rapid development, accessible primitives |
| Charts | recharts | React-native, responsive, lightweight |
| AI Chat | Vercel AI SDK + OpenAI API | Streaming, hooks, minimal boilerplate |
| Content | MDX (@next/mdx) | Markdown + React components, git-tracked |
| Data | Static JSON (MVP) | Zero infra, fast, easy to seed. Migrate to DB post-MVP |
| Analytics | Plausible (future) | GDPR-friendly, no cookie banner |
| Hosting | Vercel | Zero-config deploy, ISR, edge CDN |

---

## 2. File Structure

```
app/                          # Next.js App Router
├── page.tsx                  # Homepage
├── layout.tsx                # Root layout (nav, footer, providers)
├── globals.css               # Tailwind directives + custom tokens
├── calculator/
│   └── page.tsx              # Savings calculator
├── ev-database/
│   ├── page.tsx              # List view (filters)
│   └── [slug]/
│       └── page.tsx          # Detail view
├── market-tracker/
│   └── page.tsx              # Dashboard charts
├── 2020-vs-today/
│   └── page.tsx              # Comparison narrative
├── solar-ev/
│   └── page.tsx              # Guide + solar ROI calc
├── battery-lifecycle/
│   └── page.tsx              # Company directory
├── ev-guide/
│   └── page.tsx              # AI chat avatar
├── insights/
│   └── [slug]/
│       └── page.tsx          # MDX article renderer
├── api/
│   └── chat/
│       └── route.ts          # AI chat API route
components/
├── ui/                       # shadcn/ui components (auto-installed)
├── layout/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   └── PageWrapper.tsx
├── calculator/
│   ├── SavingsForm.tsx
│   ├── ResultsCard.tsx
│   └── ComparisonChart.tsx
├── ev-database/
│   ├── VehicleCard.tsx
│   ├── VehicleFilters.tsx
│   └── VehicleSpecs.tsx
├── charts/
│   ├── RegistrationChart.tsx
│   └── MarketShareChart.tsx
├── chat/
│   ├── ChatWidget.tsx
│   ├── MessageBubble.tsx
│   └── SuggestedPrompts.tsx
content/
├── articles/                 # .mdx files with frontmatter
│   ├── what-is-an-ev.mdx
│   ├── home-charging-guide.mdx
│   └── solar-and-evs.mdx
├── data/
│   ├── vehicles.json         # All EVs on Irish market
│   ├── market-data.json      # Monthly registration stats
│   ├── battery-companies.json
│   └── solar-data.json       # Irradiance / pricing baselines
lib/
├── utils.ts                  # cn() helper, formatters
├── calculator.ts             # TCO calculation engine
├── seo.ts                    # Metadata helpers
└── mdx.ts                    # MDX rendering config
types/
├── vehicle.ts
├── market.ts
├── calculator.ts
└── index.ts
public/
├── images/
│   └── vehicles/             # Vehicle images (static)
└── favicon.ico
```

---

## 3. Data Models

### Vehicle
```typescript
interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  variant: string;
  price: number;              // EUR before grant
  priceAfterGrant: number;    // EUR after SEAI grant
  rangeWLTP: number;          // km
  rangeRealWorld: number;     // km (adjusted for Irish conditions)
  batterySize: number;          // kWh
  chargingSpeed: number;        // kW max DC
  bodyType: 'hatchback' | 'saloon' | 'suv' | 'estate' | 'van';
  drivetrain: 'bev' | 'phev';
  availability: 'available' | 'pre-order' | 'coming-soon';
  image: string;
  motorTax: number;             // EUR annual
  grantEligible: boolean;
  specs: {
    acceleration: string;
    topSpeed: string;
    seats: number;
    bootSpace: number;
  };
}
```

### MarketData
```typescript
interface MonthlyStats {
  month: string;              // "2026-04"
  totalEVs: number;
  totalPHEVs: number;
  topModels: {
    model: string;
    registrations: number;
  }[];
  cumulativeYTD: number;
}
```

### CalculatorInputs
```typescript
interface CalculatorInputs {
  annualKM: number;
  fuelType: 'petrol' | 'diesel';
  fuelEfficiency: number;      // L/100km
  electricityRate: number;     // EUR/kWh
  homeChargingPercentage: number; // 0-100
  publicChargingCost: number;    // EUR/kWh average
  currentCarValue: number;
  yearsOfOwnership: number;
}
```

### CalculatorResults
```typescript
interface CalculatorResults {
  annualFuelCost: number;
  annualElectricityCost: number;
  annualMaintenanceSavings: number;
  annualMotorTaxSavings: number;
  annualTollSavings: number;
  totalAnnualSavings: number;
  fiveYearSavings: number;
  breakEvenYears: number;
}
```

---

## 4. API Design

### GET /api/chat
- **Method:** POST
- **Body:** `{ messages: { role: string; content: string }[] }`
- **Response:** Streaming text (Vercel AI SDK `StreamingTextResponse`)
- **System prompt:** Pre-loaded with Irish EV context, FAQ knowledge, polite objection handling
- **No persistence** — stateless for MVP

---

## 5. Calculation Engine Logic

### Savings Calculator (Irish Specifics)

```
annualFuelCost = (annualKM / 100) * fuelEfficiency * fuelPricePerLitre

homeChargingCost = (annualKM / 100) * evConsumption * homeRate * (homeChargingPct / 100)
publicChargingCost = (annualKM / 100) * evConsumption * publicRate * (1 - homeChargingPct / 100)
annualElectricityCost = homeChargingCost + publicChargingCost

maintenanceSavings = annualKM * 0.04  // ~4c/km cheaper for EVs (AA Ireland data)
motorTaxSavings = iceMotorTax - evMotorTax  // EV = €120/yr, ICE varies

tollSavings = (annualKM * 0.15) * 0.50  // Assuming 15% motorway, 50% EV discount on M50

// Total Cost of Ownership (5-year)
iceTCO = (annualFuelCost + iceMaintenance + iceMotorTax + iceInsurance + iceTolls) * 5 - residualValue

evTCO = vehiclePrice + (annualElectricityCost + evMaintenance + evMotorTax + evInsurance + evTolls) * 5 - evResidualValue
```

**Constants (Irish market):**
- Petrol price: €1.75/L
- Diesel price: €1.65/L
- Home electricity: €0.35/kWh (average)
- Public charging: €0.55/kWh (blended fast/slow)
- EV consumption: 18 kWh/100km (average)
- SEAI grant: €3,500 (BEV), €0 (PHEV post-2024 rules)
- Home charger grant: €300
- M50 EV toll discount: 50%

---

## 6. SEO Strategy

- **Static generation** for all content pages (SSG)
- **Dynamic metadata** per page using Next.js `metadata` export
- **Structured data:** Vehicle schema (Schema.org), FAQ schema, HowTo schema for calculator
- **Open Graph images** auto-generated per page
- **Sitemap:** Static routes + dynamic vehicle slugs

---

## 7. Performance Targets

| Metric | Target |
|--------|--------|
| LCP | < 2.5s |
| INP | < 200ms |
| CLS | < 0.1 |
| TTFB | < 600ms |
| Bundle (first load) | < 200KB JS |

**Techniques:**
- `next/image` for optimized images
- Code-splitting per route
- `recharts` tree-shaking
- Font subsetting (Inter)
- Static export where possible

---

## 8. Accessibility

- WCAG 2.2 AA minimum
- Keyboard navigation for calculator
- Focus trapping in modals/chat
- `prefers-reduced-motion` respected
- Semantic HTML (`<main>`, `<nav>`, `<article>`)
- Alt text on all images
- Color contrast ≥ 4.5:1

---

## 9. Security

- No user auth (MVP) → no session management
- AI chat rate-limited via Vercel KV (future) or IP-based
- Input sanitization on calculator (number bounds)
- No sensitive data collection
- `Content-Security-Policy` headers

---

## 10. Build Sequence (Overnight)

| Order | Task | Est. Time |
|-------|------|-----------|
| 1 | Scaffold Next.js + Tailwind + shadcn/ui | 10 min |
| 2 | Seed data (vehicles, market, battery companies, solar) | 30 min |
| 3 | Shared layout, nav, footer, design tokens | 30 min |
| 4 | Homepage hero + stats | 30 min |
| 5 | Savings calculator (form + engine + results) | 60 min |
| 6 | EV database (list + filters + detail) | 45 min |
| 7 | Market tracker (charts + tables) | 30 min |
| 8 | 2020 vs Today page | 20 min |
| 9 | Solar + EV guide + calculator | 30 min |
| 10 | Battery lifecycle hub | 20 min |
| 11 | AI chat avatar | 30 min |
| 12 | Content engine + seed articles | 30 min |
| 13 | SEO, metadata, sitemap | 20 min |
| 14 | Responsive polish, a11y pass | 30 min |
| 15 | Build, Lighthouse audit, fix | 20 min |
| **Total** | | **~6 hours** |

---

**Locked for build.** No further changes without explicit approval.
