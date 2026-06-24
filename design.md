# Party Lab Rules Hub — Design System

> Design Theme: **Neon Alchemist**
> Project ID: `1955226565804787469`
> Device: Desktop (1280px)
> Color Mode: Dark

---

## Brand & Style

The design system is engineered for high-energy social gaming environments. It balances a professional "Lab" precision with the chaotic energy of a late-night party. The aesthetic is a hybrid of **Modern Minimalism** and **Vaporwave-infused Glassmorphism**, utilizing deep obsidian surfaces to make vibrant, neon-reactive elements pop.

The target audience consists of tabletop gamers and socialites who value quick information retrieval without sacrificing visual excitement. The UI should feel immersive, high-tech, and premium, evoking the sensation of a digital dashboard found in a futuristic gaming lounge.

---

## Colors

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#ecb2ff` | Core brand, primary actions, Legendary difficulty |
| `primary-container` | `#bd00ff` | Electric Purple fills |
| `secondary` | `#d3fbff` | Technical data, navigation, interactive states |
| `secondary-container` | `#00eefc` | Cyan fills |
| `tertiary` | `#94db00` | Start actions, success states, quick-play tips |
| `surface` | `#11131c` | Base background |
| `surface-container-low` | `#191b24` | Card backgrounds |
| `surface-container` | `#1d1f29` | Elevated containers |
| `on-surface` | `#e1e1ef` | Primary text |
| `outline` | `#9d8ba0` | Borders, dividers |

**Override Colors:**
- Neutral: `#0f111a`
- Primary: `#bd00ff`
- Secondary: `#00f0ff`
- Tertiary: `#adff00`

---

## Typography

| Token | Font | Size | Weight | Line Height |
|---|---|---|---|---|
| `display-lg` | Lexend | 48px | 800 | 1.1 |
| `display-lg-mobile` | Lexend | 36px | 800 | 1.1 |
| `headline-md` | Lexend | 24px | 600 | 1.3 |
| `body-lg` | Inter | 18px | 400 | 1.6 |
| `body-md` | Inter | 16px | 400 | 1.6 |
| `label-caps` | JetBrains Mono | 12px | 700 | 1.0 (tracking: 0.1em) |

- **Headlines (Lexend):** tight letter spacing for impact
- **Body (Inter):** legible game rules, low-light environments
- **Labels (JetBrains Mono):** player counts, duration, difficulty metadata

---

## Layout & Spacing

| Token | Value |
|---|---|
| `base` | 8px |
| `container-max` | 1280px |
| `gutter` | 24px |
| `margin-mobile` | 16px |
| `stack-sm` | 4px |
| `stack-md` | 16px |
| `stack-lg` | 40px |

- **Desktop:** 12-column grid, 1280px max-width
- **Mobile:** Single-column, 16px side margins
- **Rhythm:** 8px square baseline
- **Safe Areas:** Cards min 24px internal padding

---

## Elevation & Depth

| Level | Description |
|---|---|
| Level 0 (Base) | Primary background `#0F111A` |
| Level 1 (Cards) | `#1A1D29` + 1px stroke 10% white |
| Level 2 (Modals) | 40% opacity blur (20px) + gradient stroke (Primary → Secondary) |
| The Glow | Outer shadow: 0px spread, 15px blur, 30% opacity accent color |

---

## Shapes (Border Radius)

| Token | Value | Usage |
|---|---|---|
| `sm` | 0.25rem | — |
| `DEFAULT` | 0.5rem | Buttons, Inputs |
| `md` | 0.75rem | — |
| `lg` | 1rem | — |
| `xl` | 1.5rem | Cards, Section Wrappers |
| `full` | 9999px | Tags, Chips |

---

## Components

### Buttons
- **Primary:** Solid Electric Purple (`#bd00ff`) + white text. Hover: Cyan neon glow.
- **Secondary:** Ghost style, 2px Cyan border, transparent background.
- **Tertiary/Utility:** JetBrains Mono text, underline expands on hover.

### Game Cards
- Top-heavy layout for imagery
- Glassmorphic footer: title + player count
- Background blur allows game art bleed-through

### Rule Lists
- Custom "Neon Dot" bullets (Primary color)
- Ordered steps: Secondary color + JetBrains Mono font

### Input Fields
- Dark background + 1px border
- Focus: border glows Cyan, label shifts to accent color

### Difficulty Chips
| Difficulty | Border Color |
|---|---|
| Easy | Lime Green (`#94db00`) |
| Medium | Cyan (`#00eefc`) |
| Hard | Electric Purple (`#bd00ff`) |

- Semi-transparent with 10% fill of respective accent color
- Shape: pill (`rounded-full`)
