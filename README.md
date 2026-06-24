# Party Lab — Rules Hub

Web app สำหรับค้นหาและดูกฎเกมปาร์ตี้ ออกแบบด้วย theme "Neon Alchemist" (dark mode + glassmorphism + neon glow) รองรับทั้งภาษาไทยและอังกฤษ

## Features

- **Game Catalog** — แสดงเกมปาร์ตี้พร้อม thumbnail, difficulty chip และ metadata
- **Smart Filter** — กรองตาม difficulty, จำนวนผู้เล่น และระยะเวลา — state sync กับ URL params (shareable link)
- **Game Rules Detail** — แสดงกฎแบบ step-by-step พร้อม notes และ warnings
- **Bilingual** — สลับภาษา TH / EN ได้ทันที
- **Skeleton Loading** — loading state ทุก page

## Tech Stack

| Category | Library |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| State | Zustand v5 |
| Icons | Lucide React |
| Fonts | Lexend · Inter · JetBrains Mono |

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3001
```

### Commands

```bash
npm run dev        # dev server (port 3001)
npm run build      # production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## Project Structure

```
app/
├── page.tsx                 # / — Home (hero + game catalog)
├── filter/page.tsx          # /filter — Filter sidebar + results
├── games/[slug]/page.tsx    # /games/[slug] — Game rules detail
├── layout.tsx               # Root layout + fonts
└── globals.css              # Tailwind + design tokens

components/                  # Shared UI components
data/                        # Static game data (TH + EN)
hooks/                       # Custom React hooks
locales/                     # i18n strings (th.ts, en.ts)
stores/                      # Zustand stores (filter, locale, theme)
types/                       # TypeScript types (ALL types live here)
utils/                       # Pure utility functions
public/games/                # Game thumbnail images
```

## Routes

| Route | Description |
|---|---|
| `/` | Home — hero search + game catalog grid |
| `/filter` | Filter — sidebar + filtered game results |
| `/games/[slug]` | Game detail — full rules view |

## Design System

Theme: **Neon Alchemist** — dark background + glassmorphism cards + neon accent glow

| Token | Value | Usage |
|---|---|---|
| `surface` | `#11131c` | Base background |
| `primary` | `#ecb2ff` | Electric Purple — primary accent |
| `secondary` | `#d3fbff` | Cyan — secondary accent |
| `tertiary` | `#94db00` | Lime Green — easy difficulty |
| `on-surface` | `#e1e1ef` | Primary text |

**Difficulty colors:** Easy = Lime · Medium = Cyan · Hard = Purple

## Domain Model

```
Game
├── slug: string              # URL identifier (e.g. "werewolf")
├── name, description, image
├── difficulty: "easy" | "medium" | "hard"
├── playerCount: { min, max }
├── duration: number          # minutes
├── tags: string[]
├── minAge: number
└── sections: { setup?, gameplay? }  →  Step[]

Step
├── text, note, warning
└── subSteps: SubStep[]       # max 1 level deep
```

## Filter Logic

- **Within type:** OR — เลือก Easy + Medium = แสดงทั้งสองระดับ
- **Across types:** AND — difficulty AND playerCount AND duration
- **Player count:** overlap — `game.min ≤ filter.max AND game.max ≥ filter.min`
- **State:** URL params → Zustand → URL (bidirectional sync)
