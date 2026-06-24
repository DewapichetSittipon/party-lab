# ADR-006 — Routing Structure: 3 Routes

**Status:** Accepted
**Date:** 2026-06-22

## Context

App มี 3 screens ตาม plan.md ต้องตัดสินใจว่าจะจัด routing อย่างไร

## Decision

ใช้ Next.js App Router กับ 3 routes:
- `/` — Home (game catalog + hero section)
- `/filter` — Game Filter page
- `/games/[slug]` — Game Details

Back button จาก `/games/[slug]` ไป `/` เสมอ — ไม่ใช้ `router.back()`

## Consequences

- Filter state ใน URL params ของ `/filter` ไม่ carry over ไป `/games/[slug]`
- User กด Back จาก Details → ไป Home ไม่ใช่ Filter (filter state ยังอยู่ใน Zustand แต่ต้อง navigate ไป /filter เองเพื่อดู)
- Home และ Filter เป็น page แยกกัน ไม่ใช่ modal หรือ drawer
