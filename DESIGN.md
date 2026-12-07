# DESIGN.md — THE AI-NATIVE BUILDER (Warm Vivid Editorial System)

## 1. Creative Concept
**"THE AI-NATIVE BUILDER"** — A sunlit architectural gallery and digital exhibition presenting Amir Hossein Enayati's applied AI engineering, agentic workflows, research, and rapid prototyping.

Built around warm alabaster surfaces (`#FAF9F5`), crisp espresso-charcoal ink (`#141413` / `#3D3929`), vivid terracotta (`#C96442`), subtle iris-violet accents (`#9C87F5`), `1px` architectural hairlines (`#DAD9D4`), and a sculptural sunlit **Intelligence Core** centerpiece. Includes an optional Light/Dark theme switch matching the `.dark` token layer (`#262624` + `#D97757`).

---

## 2. Design References & Extracted Principles
| Reference | Principle Extracted | Application in This Portfolio |
|---|---|---|
| **Lusion** (`lusion.co`) | Sculptural WebGL centerpiece lit by studio reflections, never clutter | Procedural Three.js *Intelligence Core* with `PMREMGenerator` sunlit gallery softboxes + warm pearl-ceramic & copper materials |
| **Active Theory** (`activetheory.net`) | Atmospheric depth, subtle archival grain, decoupled scroll-to-render loop | Fine paper grain (`2.5%`), GSAP ScrollTrigger proxy driving camera/core interpolation |
| **Bruno Simon** (`bruno-simon.com`) | Tactile cursor-responsive craft without blocking navigation | Smooth damped pointer parallax on the 3D sculpture; zero scroll hijacking |
| **Awwwards / Godly** (`awwwards.com`, `godly.design`) | Oversized typographic hierarchy, asymmetry, open hairline grids instead of endless rounded cards | `Syne` display headlines, 12-column asymmetrical `4/8` & `5/7` splits, `1px` stone rules |
| **Anthropic `frontend-design` & Claude Palette** | Warm, human-crafted editorial clarity with vivid terracotta focal restraint | `#FAF9F5` canvas, `#141413` display ink, `#C96442` vivid terracotta primary accent, `#E9E6DC` warm linen surfaces |

---

## 3. Color Tokens (Claude-Inspired Light & Dark System)
- **Light Mode (Default):**
  - `--background`: `#FAF9F5` (Warm alabaster gallery canvas)
  - `--sidebar`: `#F5F4EE` (Soft linen elevation)
  - `--popover`: `#FFFFFF` (Crisp editorial plate / console)
  - `--secondary` / `--muted`: `#E9E6DC` / `#EDE9DE` (Warm stone surfaces)
  - `--card-foreground`: `#141413` (Primary display & heading ink)
  - `--foreground`: `#3D3929` (Warm espresso body ink)
  - `--muted-foreground`: `#83827D` (Indices, metadata, captions)
  - `--border`: `#DAD9D4` (Architectural 1px hairlines)
  - `--primary`: `#C96442` (Vivid terracotta — surname **Enayati**, primary actions, active markers)
  - `--chart-2`: `#9C87F5` (Restrained iris accent for schematic depth)
- **Dark Mode (Optional Toggle `.dark`):**
  - `--background`: `#262624`
  - `--popover`: `#30302E`
  - `--primary`: `#D97757`
  - `--border`: `#3E3E38`

---

## 4. Typography Scale
- **Display (`Syne`, 600 / 700 / 800):** Oversized headlines (`clamp(2.7rem, 6.8vw, 5.25rem)`), tight tracking `-0.04em`, `line-height: 0.94`.
- **Body (`Plus Jakarta Sans`, 400 / 500 / 600):** Editorial legibility (`15px–17px`, max measure `62ch`).
- **Technical / Index (`JetBrains Mono`, 400 / 500):** Chapter stamps (`01 / 07`), dates, schema diagrams, tags (`11px–12px`).
- **Persian RTL (`Vazirmatn`, 400 / 500 / 600):** Native Persian chat typography.

---

## 5. Motion & Performance Strategy
- GSAP `ScrollTrigger` (`gsap.context` + `gsap.matchMedia`) for entrance staggers, hairline reveals, and scrubbed 3D scroll proxy; respects `prefers-reduced-motion: reduce`.
- Lazy-loaded WebGL chunk (`three`), adaptive DPR (`<= 1.75`), `IntersectionObserver` render pause off-screen, pure SVG/CSS static fallback on mobile (`< 768px`) and reduced-motion.
