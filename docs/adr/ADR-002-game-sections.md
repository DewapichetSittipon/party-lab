# ADR-002 — Game Sections: Fixed Names, Optional Presence

**Status:** Accepted
**Date:** 2026-06-22

## Context

หน้า Game Details มี section "Setup" และ "Gameplay" ต้องตัดสินใจว่า section name เป็น fixed หรือ dynamic และแต่ละเกมต้องมีครบทั้งสองไหม

## Decision

Section name เป็น fixed enum: `setup | gameplay`

แต่ optional per game — บางเกมอาจมีแค่ section เดียวโดยไม่มี section อีกอัน

## Consequences

- TypeScript type: `Partial<Record<SectionType, Step[]>>`
- Component ต้อง handle กรณีที่ section ไม่มีอยู่ (ไม่ render)
- ไม่รองรับ custom section name ในอนาคตโดยไม่ refactor type
