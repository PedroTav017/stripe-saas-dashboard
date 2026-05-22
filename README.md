# 🛰️ Cosmic Data Terminal

> **“A subscription gateway to planetary intelligence.”**

Cosmic Data Terminal is a space intelligence SaaS platform mock built with **Next.js 14 App Router**, **TypeScript**, and **Tailwind CSS**. Its visual design direction is strictly **NASApunk** inspired by SpaceX telemetry controls, NASA internal mission software, and high-fidelity aerospace instrumentation.

> [!NOTE]
> **Portfolio / Concept Showcase**: Cosmic Data Terminal is an interactive mock project designed to demonstrate a high-fidelity space terminal UI with a core focus on **Stripe subscriptions/payments & Database integration**. It serves as a visual concept and developer portfolio piece, simulating an analyst AI system via OpenRouter AI. It does not connect to real space systems. Deployed version uses free model **openai/gpt-oss-120b:free** therefore responses may be laggy and not have as much quality compared to any paid model.

---

## 🚀 Key Features

1. **Mission Control Dashboard**: Clean, responsive, grid-based dashboard with live system health indicators, telemetry logs, active orbital satellite stats, and subscription tier panels.
2. **Structured Space Data Modules**:
   - `/data/planets`: Deep-space telemetry classification datasets.
   - `/data/asteroids`: Near-Earth Object tracking feed (velocities, sizes, miss distances).
   - `/data/weather`: Space weather solar activity levels and geomagnetic Kp indices.
3. **Cosmic Analyst AI**: Secure server-side OpenRouter integration providing instant, formatted scientific mission reports on cosmic events.
4. **Subscription Gateway**: Full Stripe Checkout test integration supporting multi-clearance pricing tiers (Explorer, Analyst, Mission Control).
5. **Clearance Security**: Robust login and signup systems powered by Supabase Auth with structured session persistence.

---

## 🛠️ Architecture & Tech Stack

```text
cosmic-data-terminal/
├── app/                  # Next.js 14 App Router
│   ├── (dashboard)/      # Protected dashboard views (Mission Control, Data, AI)
│   ├── api/              # Secure backend functions (AI core, Stripe gateway)
│   ├── auth/             # Login & Clearance signup terminals
│   ├── page.tsx          # Premium NASApunk landing gate
│   └── layout.tsx        # High-fidelity typography (Inter + JetBrains Mono)
├── components/           # Modular component architecture
│   ├── landing/          # Hero, Features, Pricing sections
│   └── layout/           # Shared persistent headers & sidebars
├── lib/                  # Initialized SDK clients (Stripe, Supabase)
└── .env.example          # Operational secrets blueprint
```

- **Frontend Framework**: Next.js 14+ (App Router)
- **Programming Language**: TypeScript
- **Styling Engine**: Tailwind CSS (Custom NASApunk color palette & glass panels)
- **Animation Framework**: Framer Motion (Restrained, smooth technical fade-ins)
- **Authentication**: Supabase Auth (Session management & Protected routes)
- **Payment Processor**: Stripe Checkout (Test mode subscription flows)
- **AI Integration**: OpenRouter API (Gemini Engine)

---

## ⚙️ Setup & Installation

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/your-username/cosmic-data-terminal.git
cd cosmic-data-terminal
npm install
```

### 2. Configure Environment Secrets

Copy `.env.example` to `.env.local` and insert your operational tokens:

```bash
cp .env.example .env.local
```

Configure the following parameters inside `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` / `STRIPE_SECRET_KEY`
- `OPENROUTER_API_KEY`
- `NEXT_PUBLIC_APP_URL` (Defaults to `http://localhost:3000`)

### 3. Launch Mission Control

```bash
npm run dev
```

The terminal interface will be active at `http://localhost:3000`.

*All Systems Nominal. Mission is GO.*
