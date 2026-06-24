# ADR-007 — Game Slug: Explicit, Hardcoded in Data

**Status:** Accepted
**Date:** 2026-06-22

## Context

Game Details ใช้ URL `/games/[slug]` ต้องตัดสินใจว่า slug มาจากไหน

## Decision

`slug` เป็น mandatory field ใน Game type กำหนดโดย Dev ตอนเพิ่มเกม — ไม่ generate อัตโนมัติจาก `name`

## Consequences

- ชื่อเกมเปลี่ยนได้โดยไม่ทำ URL เสีย
- Slug ต้อง unique across all games (enforce by convention ไม่ใช่ runtime check)
- Dev ต้องระวังตั้ง slug ที่ URL-safe (lowercase, hyphen-separated)
