# ADR-005 — Filter State: URL as Source of Truth, Zustand as Cache

**Status:** Accepted
**Date:** 2026-06-22

## Context

Filter ต้องคงค่าเมื่อ user navigate back และต้องสามารถแชร์ URL ได้

## Decision

- **URL params** เป็น source of truth: `?difficulty=easy,medium&players=4-8&duration=10-45`
- **Zustand** เป็น cache/derived state — sync มาจาก URL
- ตอน page mount: อ่าน URL params → hydrate เข้า Zustand
- ตอน filter เปลี่ยน: update Zustand → sync กลับ URL params

## Consequences

- Filter state shareable via URL
- Filter คงค่าเมื่อ navigate back (URL ยังอยู่)
- ต้องมี hydration logic ตอน mount ระวัง infinite loop ระหว่าง URL sync และ Zustand update
- Duration และ PlayerCount serialize เป็น `min-max` string ใน URL
