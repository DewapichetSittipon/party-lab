# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Party Lab Rules Hub — web app สำหรับค้นหาและดูกฎเกมปาร์ตี้ Desktop-first (1280px), design theme "Neon Alchemist" (dark mode, glassmorphism, neon glow)

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Zustand · Lucide React
**Fonts:** Lexend, Inter, JetBrains Mono (Google Fonts)

## Commands

```bash
npm run dev       # dev server
npm run build     # production build
npm run lint      # ESLint
npm run typecheck # tsc --noEmit
```

## Architecture

### Routes (3 only)

| Route | Page |
|---|---|
| `/` | Home — hero + game catalog grid |
| `/filter` | Game Filter — filter sidebar + results |
| `/games/[slug]` | Game Details — full rules view |

Back button in Game Details always navigates to `/` (hardcoded), never `router.back()`.

### Data Flow

All game data is **static** — hardcoded in `app/data/`. No CMS, no API, no loading states needed for game content.

Filter state: **URL params are source of truth** → hydrate into Zustand on mount → sync back to URL on change. This enables shareable URLs and filter persistence on back-navigation.

### Domain Model

```
Game
├── slug: string              # URL identifier, hardcoded (e.g. "werewolf")
├── name: string
├── description: string
├── image: string
├── difficulty: "easy" | "medium" | "hard"
├── playerCount: { min: number; max: number }
├── duration: number          # minutes
├── tags: string[]
├── minAge: number
└── sections: Partial<Record<"setup" | "gameplay", Step[]>>

Step
├── text: string
├── note: string
├── warning: string
└── subSteps: SubStep[]       # max 1 level deep — SubStep has no children

SubStep
├── text: string
├── note: string
└── warning: string
```

All Game fields are mandatory. SubStep has no `subSteps` — max depth is 2 levels (Step → SubStep).

### Filter Logic

- **Within a filter type:** OR (multi-select difficulty: Easy OR Medium)
- **Across filter types:** AND (difficulty AND playerCount AND duration)
- **PlayerCount:** overlap logic — `game.min ≤ filter.max AND game.max ≥ filter.min`
- **Duration:** range `[min, max]` tuple (slider)
- **FilterState type:** `{ difficulty: DifficultyLevel[], playerCount: [number, number], duration: [number, number] }`

## Coding Conventions

- **TypeScript ทุกไฟล์** — ไม่มี `.js` / `.jsx`
- **Arrow functions เสมอ** — `const foo = () => {}` ไม่ใช้ `function foo() {}`
- **ห้ามประกาศ `type` / `interface` ใน `.tsx`** — ย้ายไปไว้ใน `types/` ทั้งหมด
- **Import ใช้ `@` alias เสมอ** — `@/components/...`, `@/hooks/...` ไม่ใช้ relative path `../../`
- **Single responsibility** — component เล็กและ reusable, ไม่มี magic number, ไม่มี dead code

## Design Tokens

ดู `design.md` สำหรับ full spec ย่อสำคัญ:

**Colors (Tailwind custom tokens):**
- `surface`: `#11131c` — base background
- `surface-container-low`: `#191b24` — card backgrounds
- `surface-container`: `#1d1f29` — elevated containers
- `primary`: `#ecb2ff` / `primary-container`: `#bd00ff` — Electric Purple
- `secondary`: `#d3fbff` / `secondary-container`: `#00eefc` — Cyan
- `tertiary`: `#94db00` — Lime Green
- `on-surface`: `#e1e1ef` — primary text
- `outline`: `#9d8ba0` — borders

**Typography:**
- Headlines: Lexend (display-lg: 48px/800, headline-md: 24px/600)
- Body: Inter (body-lg: 18px, body-md: 16px)
- Labels/metadata: JetBrains Mono (label-caps: 12px/700, tracking 0.1em)

**Effects:**
- Cards: `#1A1D29` + 1px stroke 10% white (Level 1 elevation)
- Glow: `box-shadow: 0 0 15px <accent>4d` (30% opacity)
- Glassmorphism: `backdrop-filter: blur(20px)` + 40% opacity

**Difficulty Chip colors:** Easy = Lime (`#94db00`), Medium = Cyan (`#00eefc`), Hard = Purple (`#bd00ff`)

## Project Structure

```
app/
├── page.tsx                  # /  (Home)
├── filter/page.tsx           # /filter
├── games/[slug]/page.tsx     # /games/[slug]
├── layout.tsx                # root layout + fonts
├── globals.css               # Tailwind + design tokens
├── components/               # shared UI components
├── hooks/                    # custom React hooks
├── stores/                   # Zustand stores
├── utils/                    # pure utility functions
├── data/                     # static game data
└── types/                    # TypeScript types & interfaces (ALL types live here)
```

## Key Docs

- `design.md` — full design system spec
- `docs/glossary.md` — term definitions and type shapes
- `docs/adr/` — architecture decision records (ADR-001 through ADR-007)
