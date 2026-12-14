# BASLUNE Visual Brand Guidelines v1.0 (Approved Foundation)

**Status:** Approved Official Design System  
**Direction:** Future Technology & Understated Luxury  
**Languages:** Kurdish (Sorani), Arabic, English (Full RTL & LTR Parity)  

---

## 1. Official Brand Logo

- **Sole Official Logo:** `/public/assets/aistudio/1795132467741_9bb08bf8.jpg` (`2048×2048`).
- **Preservation Rule:** The sole official BASLUNE logo. Original artwork preserved without modification—never redraw, recolor, crop, stretch, or generate alternative logo versions.

---

## 2. Official Color Tokens

| Token | Name | Hex | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | Deep Graphite | `#111315` | Primary Dark Theme canvas; Light Theme primary ink |
| `--bg-surface` | Carbon Slate | `#191C20` | Elevated Dark Theme containers, cards, drawers |
| `--ink-primary` | Warm Ivory | `#EFE6D5` | Primary Dark Theme headlines/text; Light Theme elevated contrast |
| `--ink-secondary` | Brushed Silver | `#B4BBC4` | Secondary text, metadata, `1px` structural hairlines |
| `--accent-champagne` | Champagne | `#C2A678` | Restrained focus accents, borders, active indicators |
| `--bg-light-canvas` | Porcelain Ivory | `#F7F3EC` | Light Theme primary reading canvas |
| `--accent-champagne-ink` | Deep Champagne | `#8F7347` | WCAG AA (`4.54:1`) accent ink on light surfaces |

---

## 3. Typography & Trilingual Parity

- **English (LTR):** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`)
- **Kurdish Sorani & Arabic (RTL):** `IBM Plex Sans Arabic` (`400`, `500`, `600`, `700`)
- **Technical / Tokens:** `JetBrains Mono` (`tabular-nums`)
- **Sorani Unicode Verification Matrix:** `پ چ ژ ڤ گ ک ڵ ڕ ۆ ێ ە ی ئ` + ZWNJ (`\u200C`)
- **Script Rules:** `letter-spacing: 0` strictly enforced on all Arabic and Kurdish Sorani text; `10%–15%` taller line-height in RTL (`1.26` display, `1.75` body).

---

## 4. Spacing, Grid & Architectural Discipline

- **Base Grid:** `4px` micro / `8px` spatial rhythm (`8, 16, 24, 32, 48, 64, 96, 128px`).
- **Columns:** Mobile `4` (`16px` gutter) · Tablet `8` (`24px` gutter) · Desktop `12` (`24–32px` gutter, max `1280px`).
- **Radii:** Sharp architectural corners (`2px`, `6px`, `8px`, `12px`). No pill buttons (`9999px`) on UI containers.
- **Logical Layout:** All directional spacing and alignment must use CSS logical properties (`ps-*`, `pe-*`, `ms-*`, `me-*`, `text-start`) for seamless RTL/LTR mirroring.
