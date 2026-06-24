# ADR-001 — Rule Structure: Ordered Steps with 2-Level Nesting

**Status:** Accepted
**Date:** 2026-06-22

## Context

ต้องการ data model สำหรับเก็บกฎเกม Rule มีหลายรูปแบบที่เป็นไปได้ (free-text, ordered steps, named constraints)

## Decision

Rule = ordered step แต่ละ step มี:
- `text` — เนื้อหาหลัก (mandatory)
- `note` — คำอธิบายเสริม (mandatory)
- `warning` — คำเตือน (mandatory)

แต่ละ step มี `subSteps[]` ได้ โดย max depth = 2 ระดับ (Step → SubStep) SubStep ไม่มี subSteps ของตัวเอง

## Consequences

- ไม่ต้อง recursive component — รู้ depth ล่วงหน้า
- Type ง่ายและ predictable
- ถ้าเนื้อหาในอนาคตต้องการ level 3+ จะต้อง refactor data model และ component
