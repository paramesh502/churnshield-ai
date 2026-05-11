# ChurnShield AI 🛡️

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/paramesh502/churnshield-ai)

A futuristic, production-ready frontend UI for an AI-powered E-commerce Churn Prediction platform.

> 🌐 **Live Demo:** https://churnshield-ai.vercel.app *(available after Vercel deployment)*

---

## Prerequisites

Make sure you have these installed on your machine:

- **Node.js** v18 or higher → https://nodejs.org
- **npm** v9 or higher (comes with Node.js)

Check your versions:
```bash
node -v
npm -v
```

---

## Setup & Run

### 1. Install dependencies
```bash
cd churnshield-ai
npm install
```
> This will download all packages into `node_modules/` (~450MB). Takes 1–2 minutes.

### 2. Start the development server
```bash
npm run dev
```

### 3. Open in browser
```
http://localhost:3000
```

---

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Landing | `/` | Hero section, features, stats, testimonials |
| Dashboard | `/dashboard` | Analytics cards, churn trends, revenue charts |
| Customers | `/customers` | Customer table with search, filter, sort, pagination |
| Prediction | `/predict` | AI churn prediction form with results |
| AI Insights | `/insights` | Feature importance, SHAP analysis, retention strategies |

---

## Other Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (hot reload) |
| `npm run build` | Build for production |
| `npm run start` | Run production build |
| `npm run lint` | Run ESLint |

---

## Tech Stack

- **Next.js 15** — React framework
- **TypeScript** — Type safety
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Animations
- **Recharts** — Charts and graphs
- **Radix UI** — Accessible UI primitives
- **Lucide React** — Icons

---

## Project Structure

```
churnshield-ai/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── ClientLayout.tsx    # Theme + navbar wrapper
│   ├── globals.css         # Global styles + animations
│   ├── page.tsx            # Landing page
│   ├── dashboard/page.tsx  # Dashboard
│   ├── customers/page.tsx  # Customer analytics
│   ├── predict/page.tsx    # Churn prediction
│   └── insights/page.tsx   # AI insights
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── ParticleBackground.tsx
│   ├── shared/
│   │   ├── AnimatedCounter.tsx
│   │   ├── StatCard.tsx
│   │   └── SkeletonCard.tsx
│   └── ui/
│       ├── button.tsx
│       ├── badge.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── progress.tsx
│       └── separator.tsx
├── data/
│   └── mockData.ts         # All mock data
├── lib/
│   └── utils.ts            # Utilities + prediction logic
├── package.json
└── README.md
```

---

## Notes

- This is a **frontend-only** project — no backend, no database, no authentication.
- All data is mock/static. The churn prediction uses a local scoring algorithm.
- Supports **dark mode** (default) and **light mode** via the toggle in the navbar.
