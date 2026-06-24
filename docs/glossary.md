# Glossary — Party Lab Rules Hub

> คำศัพท์และ type definitions ที่ใช้ใน project นี้
> Last Updated: 2026-06-22

---

## Domain Terms

| Term | Definition |
|---|---|
| **Game** | เกมปาร์ตี้หนึ่งชื่อ มีข้อมูล metadata และ sections ทุก field mandatory |
| **Section** | กลุ่มของ steps ภายในเกม มีแค่ 2 ชนิด: `setup` และ `gameplay` — optional per game |
| **Step** | กฎหนึ่งข้อใน section มี `text`, `note`, `warning` และมี `subSteps[]` ได้ |
| **SubStep** | Step ลูกระดับที่ 2 — ไม่มี subSteps ของตัวเองอีก (max depth = 2) |
| **Slug** | URL-safe identifier ของ game เช่น `werewolf`, `one-night-ultimate` — hardcode ใน data, ต้อง unique |
| **DifficultyLevel** | `"easy" \| "medium" \| "hard"` |
| **PlayerCount** | `{ min: number; max: number }` — จำนวนผู้เล่นที่รองรับ |
| **SectionType** | `"setup" \| "gameplay"` |

---

## Filter Terms

| Term | Definition |
|---|---|
| **FilterState** | `{ difficulty: DifficultyLevel[], playerCount: [number, number], duration: [number, number] }` |
| **Overlap Logic** | Logic สำหรับ filter playerCount: แสดง game ถ้า `game.min ≤ filter.max AND game.max ≥ filter.min` |
| **Hydration** | กระบวนการอ่าน URL params และ set เข้า Zustand ตอน page mount |
| **Source of Truth** | URL params — Zustand เป็น cache ที่ sync มาจาก URL |

---

## Navigation Terms

| Term | Definition |
|---|---|
| **Back Navigation** | จาก Game Details (`/games/[slug]`) → Home (`/`) เสมอ ไม่ขึ้นอยู่กับ referrer |

---

## Routes

| Route | Page |
|---|---|
| `/` | Home — game catalog + hero section |
| `/filter` | Game Filter — filter sidebar + results |
| `/games/[slug]` | Game Details — full rules view |
