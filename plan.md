# Party Lab Rules Hub — Project Plan

> Stitch Project ID: `1955226565804787469`
> Created: 2026-06-22
> Last Updated: 2026-06-22
> Visibility: Private

---

## Overview

Party Lab Rules Hub เป็น web app สำหรับค้นหาและดูกฎเกมปาร์ตี้ มีระบบ filter เกม และหน้า detail ของแต่ละเกม ออกแบบสำหรับ Desktop (1280px) ด้วย design theme "Neon Alchemist" — dark mode, glassmorphism, neon glow effects.

---

## Screens

### 1. Party Lab - Home
- **Screen ID:** `9434bf73f4ca4856a4bb7f6addaf9aca`
- **Size:** 1280 × 3874px
- **Description:** หน้าหลักของ app แสดง game catalog ทั้งหมด มี hero section และ grid ของ game cards

### 2. Party Lab - Game Filter
- **Screen ID:** `1525932f7eac4b25be39b90fb7b449c9`
- **Size:** 1280 × 2782px
- **Description:** หน้า filter/browse เกม ให้ user กรองตาม difficulty, player count, duration

### 3. Party Lab - Game Details (Werewolf)
- **Screen ID:** `142cc26723ef4c02a48d0ef325e47274`
- **Size:** 1280 × 3008px
- **Description:** หน้า detail ของเกม Werewolf แสดงกฎ setup และ gameplay แบบเต็ม

---

## User Flow

```
Home
 ├── Browse game cards → Game Details
 └── Filter button → Game Filter → Game Details
```

---

## Implementation Phases

### Phase 1 — Foundation
- [ ] Setup project (Next.js / Vite + Tailwind)
- [ ] Configure design tokens (colors, typography, spacing) จาก `design.md`
- [ ] สร้าง base layout และ navigation

### Phase 2 — Core Components
- [ ] `GameCard` component (glassmorphic footer, game art)
- [ ] `DifficultyChip` component (Easy/Medium/Hard)
- [ ] `RuleList` component (Neon Dot bullets)
- [ ] `Button` variants (Primary, Secondary, Tertiary)
- [ ] `InputField` component (Cyan focus glow)

### Phase 3 — Pages
- [ ] **Home page** — hero + game card grid
- [ ] **Game Filter page** — filter sidebar + results
- [ ] **Game Details page** — full rules view (Setup, Gameplay sections)

### Phase 4 — Polish
- [ ] Neon glow effects (CSS box-shadow)
- [ ] Glassmorphism (backdrop-filter blur)
- [ ] Responsive mobile layout
- [ ] Transitions / hover states

---

## Tech Stack

| Layer | Choice |
|---|---|
| Language | TypeScript |
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| State | Zustand |
| Fonts | Google Fonts: Lexend, Inter, JetBrains Mono |
| Icons | Lucide React |

---

## Project Structure

```
src/
├── components/   # shared UI components
├── pages/        # page-level components / Next.js routes
├── hooks/        # custom React hooks
├── stores/       # Zustand stores
├── utils/        # pure utility functions
├── data/         # static data, constants, mock data
└── types/        # TypeScript types & interfaces
```

---

## Coding Conventions

- **TypeScript ทุกไฟล์** — ไม่มี `.js` / `.jsx`
- **Arrow functions เสมอ** — ใช้ `const foo = () => {}` ไม่ใช้ `function foo() {}`
- **ห้ามประกาศ `type` / `interface` ใน `.tsx`** — ย้ายไปไว้ใน `src/types/` ทั้งหมด แล้ว import เข้ามาใช้
- **Import ใช้ `@` alias เสมอ** — ใช้ `@/components/...`, `@/hooks/...` ฯลฯ ไม่ใช้ relative path (`../../`)
- **Best practices เสมอ** — single responsibility, ไม่มี magic number, ตั้งชื่อ variable/function ให้สื่อความหมาย, ไม่มี dead code, component เล็กและ reusable

---

## Design References

- Design System: `design.md`
- Stitch Screens: [Party Lab Rules Hub](https://stitch.withgoogle.com) → `projects/1955226565804787469`
