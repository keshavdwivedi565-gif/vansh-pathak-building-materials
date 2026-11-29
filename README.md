# Vansh Pathak Building Material — Official Corporate Website

Minimal-modular, mobile-first, bilingual (**English / हिन्दी**) multi-page corporate website for **Vansh Pathak Building Material** (Proprietor: **Ashirwad Pathak**), inspired by flagship building-material portals (`wondercement.com` & `ultratechcement.com`).

## Business Overview
- **Firm Name:** Vansh Pathak Building Material (`वंश पाठक बिल्डिंग मटेरियल`)
- **Proprietor:** Ashirwad Pathak
- **GSTIN:** `09LXRPS7510J1ZG` (Registered `2021` • `6 yrs`)
- **Address:** `3JVG+4QP देहगवां, Padariya, Antar, Uttar Pradesh 243638` (Sahaswan, Budaun, UP)
- **Operating Hours:** `Opens 8:00 AM – Closes 8:00 PM • All 7 Days`
- **Direct Phone / WhatsApp:** `+91 6398413737`
- **Divisions:**
  1. **Authorized Cement Dealership** — Wonder Cement & UltraTech Cement (+ Calcium Aluminate, Portland & Slag Cement)
  2. **9 Building Material Categories (21 Zero-Price Products)** — Cement, Round Bars, Galvanized Iron Wire, Stainless Steel Wire, Crushed Stone, Pebbles, Metal Bolt, Iron Screw, Steel Screw
  3. **Material & Logistics Transport Services**
  4. **Grains Trading Agency**

## Replacing Placeholder Photography With Client Photos
All site photographs live in `public/images/` and are mapped in one file (`src/data/mediaAssets.ts`):
- `public/images/hero-indian-home.jpg` — Home hero chapter 1 & About page
- `public/images/hero-structural-build.jpg` — Home hero chapter 2 & Build Smart step 1
- `public/images/cement-supply.jpg` — Cement dealership & Cement category
- `public/images/steel-bars-angles.jpg` — Round bars, angles & rods
- `public/images/stone-aggregates.jpg` — Crushed stone & pebbles
- `public/images/wires-fasteners.jpg` — GI/SS wires, bolts, nuts & screws
- `public/images/transport-logistics.jpg` — Transport Services division
- `public/images/grains-trading.jpg` — Grains Trading Agency division

Simply drop real client photographs with the same filenames into `public/images/` (or update `src/data/mediaAssets.ts`).

## Commands
```bash
npm install
npm run dev      # Starts Vite on 0.0.0.0:5173
npm test         # Runs Vitest verification suite
npm run build    # Runs TypeScript check + production build
```
