# ADR-004 — Filter Logic: AND Across Types, OR Within Type

**Status:** Accepted
**Date:** 2026-06-22

## Context

Filter page มี 3 ประเภท: difficulty, playerCount, duration ต้องตัดสินใจว่า filter หลายอันรวมกันอย่างไร

## Decision

- **ภายใน filter type เดียวกัน:** OR — user เลือกได้หลายค่า เช่น Easy + Medium
- **ระหว่าง filter type:** AND — ต้องผ่านทุก filter type ที่มีค่า

PlayerCount ใช้ **overlap logic:**
```
game.playerCount.min <= filter.max AND game.playerCount.max >= filter.min
```

Duration ใช้ **range slider** — user กำหนด `[min, max]` เอง

## Consequences

- Filter function รับ `FilterState` และ `Game[]` คืน `Game[]`
- Difficulty filter เป็น `DifficultyLevel[]` (multi-select)
- PlayerCount และ Duration filter เป็น `[number, number]` tuple
- Game ที่ไม่ถูก filter ใด → แสดงทั้งหมด (empty filter = no constraint)
