# ADR-003 — Static Data, All Fields Mandatory

**Status:** Accepted
**Date:** 2026-06-22

## Context

ต้องตัดสินใจว่า Game data มาจากไหนและ field ไหนบ้างที่ mandatory

## Decision

Game data hardcode ใน `src/data/` โดย Dev/Admin เท่านั้น ไม่มี CMS หรือ Admin UI

ทุก field ของ Game type เป็น mandatory:
- `slug` — URL identifier
- `name` — ชื่อเกม
- `description` — คำอธิบายสั้น
- `image` — cover art
- `difficulty` — `easy | medium | hard`
- `playerCount` — `{ min: number; max: number }`
- `duration` — นาที (number)
- `tags` — `string[]`
- `minAge` — number
- `sections` — `Partial<Record<SectionType, Step[]>>`

## Consequences

- TypeScript type safety เต็มที่ ไม่มี `null | undefined` ใน component
- ไม่ต้อง handle empty state หรือ loading state สำหรับ game data
- เพิ่มเกมใหม่ต้องกรอกข้อมูลครบทุก field เสมอ
