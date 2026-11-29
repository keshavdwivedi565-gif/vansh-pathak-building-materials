# DESIGN.md — Vansh Pathak Building Material

## 1. Visual Direction & Corporate Structure

- **85% Calm Neutral Foundation (`#FAFAFA` / `#FFFFFF` / `#F4F4F2`), 10% Deep Slate (`#141518`), 5% Brand Red & Warm Gold (`#B91C1C` & `#F5B800`):** Clean architectural hierarchy inspired by Wonder Cement and UltraTech Cement corporate portals without clutter.
- **Authoritative Corporate Header:**
  1. Slim dark top utility bar (`#141518`) showing live IST operating hours (`Opens 8:00 AM – Closes 8:00 PM • All 7 Days`), `GSTIN: 09LXRPS7510J1ZG`, and `+91 6398413737`.
  2. Signature `3px` Red & Warm-Gold accent rule.
  3. Crisp `68px` white navigation bar displaying the geometric SVG emblem, full firm name **`Vansh Pathak Building Material`** (`Proprietor: Ashirwad Pathak • Sahaswan, Budaun`), all 7 real page links (`Home`, `Materials`, `Cement`, `Transport`, `Grains`, `About`, `Contact`), `हिन्दी / EN` toggle, and direct `Enquire` CTA (collapsing cleanly into a responsive drawer below `1024px` with zero duplicate bottom tab bars).
- **Balanced 3-Column Corporate Footer:**
  1. Top firm identity & direct Call / WhatsApp CTA bar.
  2. Spacious `md:grid-cols-3` layout: Pages & Divisions, 9 Material Category chips, and Verified Location & Timings with Google Maps link.
  3. Clean statutory copyright & HSN bar (`2517 • 2523 • 7214 • 7217 • 7318`).

## 2. Color Tokens (Verified WCAG AA Contrast)

| Token | Hex | Role |
|---|---|---|
| `canvas` | `#FAFAFA` | Page background |
| `surface` | `#FFFFFF` | Cards, header & clean content bands |
| `muted` | `#F4F4F2` | Subtle stone dividers & secondary chips |
| `chassis` | `#141518` | Top utility bar & corporate footer |
| `ink` | `#18181B` | Primary text (`16.9:1` on white) |
| `ink-secondary` | `#52525B` | Body copy (`7.4:1` on white) |
| `brand-red` | `#B91C1C` | Primary CTA & active indicator (`6.47:1` with `#FFFFFF`) |
| `brand-yellow` | `#F5B800` | Warm Gold accent (`10.2:1` with `#18181B` dark ink) |

## 3. Typography

- **Display / Headings:** `Plus Jakarta Sans` (`600`, `700`)
- **Body & UI:** `Manrope` (`400`, `500`, `600`, `700`)
- **Hindi:** `Noto Sans Devanagari` (`400`, `600`, `700`)
- **Statutory Codes & Numerals:** `JetBrains Mono` (`500`, `600`) with `tabular-nums`
