# DESIGN.md — THE AI-NATIVE BUILDER

## 1. Creative Concept
**"THE AI-NATIVE BUILDER"** — A digital exhibition presenting Amir Hossein Enayati's applied AI engineering, agentic workflows, research, and rapid prototyping.

Rather than a template developer grid or a SaaS dashboard, the site treats every work sample as an exhibition plate: monumental obsidian negative space, surgical 1px liquid-chrome hairlines, high-contrast editorial typography, and one sculptural WebGL centerpiece (**The Intelligence Core**) representing the convergence of **Research, Reasoning, and Creation**.

---

## 2. Design References & Extracted Principles
| Reference | Principle Extracted | Application in This Portfolio |
|---|---|---|
| **Lusion** (`lusion.co`) | Sculptural WebGL centerpiece lit by studio reflections, never visual clutter | Procedural Three.js *Intelligence Core* with `PMREMGenerator` studio softbox lighting + obsidian/chrome materials |
| **Active Theory** (`activetheory.net`) | Atmospheric obsidian depth, subtle film grain, decoupled scroll-to-render loop | `#050508` base, 3% SVG grain layer, GSAP ScrollTrigger proxy driving camera/core interpolation |
| **Bruno Simon** (`bruno-simon.com`) | Tactile cursor-responsive craft that elevates without blocking navigation | Smooth damped pointer parallax on the 3D sculpture; zero scroll hijacking or gated interactions |
| **Awwwards / Godly** (`awwwards.com`, `godly.design`) | Oversized typographic hierarchy, asymmetry, open hairline grids instead of endless rounded cards | `Syne` display headlines, 12-column asymmetrical `4/8` & `5/7` splits, `1px` architectural rules |
| **Anthropic `frontend-design` & Codrops** | Cohesive static composition first; zero AI clichés; strict reduced-motion & performance discipline | Full semantic HTML + CSS static fallback; zero gradient text everywhere, zero random particle clouds |

---

## 3. Color Tokens
- `--bg-obsidian`: `#050508` (Primary canvas)
- `--bg-stage`: `#0B0B11` (Elevated exhibition plate)
- `--bg-plate`: `#101018` (Interactive console / modal surface)
- `--chrome-primary`: `#F3F3F7` (Alabaster / brushed chrome primary ink)
- `--chrome-secondary`: `#A4A4B3` (Secondary editorial copy)
- `--chrome-muted`: `#606072` (Indices, metadata, captions)
- `--hairline`: `rgba(255, 255, 255, 0.10)` (Structural 1px dividers)
- `--hairline-chrome`: `rgba(255, 255, 255, 0.24)` (Specular hover borders)
- `--accent-violet`: `#8B5CF6` (Electric violet — reserved for surname **Enayati**, primary active indicators, and restrained core rim light)
- `--accent-violet-soft`: `rgba(139, 92, 246, 0.16)`

---

## 4. Typography Scale
- **Display (`Syne`, 600 / 700 / 800):**
  - Hero `h1`: `clamp(2.9rem, 6.8vw, 6.25rem)`, `line-height: 0.94`, `letter-spacing: -0.04em`
  - Section titles `h2`: `clamp(2rem, 3.8vw, 3.35rem)`, `line-height: 1.02`, `letter-spacing: -0.03em`
  - Project showcase titles `h3`: `clamp(1.65rem, 2.6vw, 2.35rem)`
- **Body (`Plus Jakarta Sans`, 400 / 500 / 600):**
  - Editorial summary: `1.0625rem–1.25rem` (`17px–20px`), `max-width: 62ch`, `line-height: 1.65`
  - Body copy: `0.9375rem–1rem` (`15px–16px`), `line-height: 1.65`
- **Technical / Index (`JetBrains Mono`, 400 / 500):**
  - Chapter stamps (`01 / 07`), dates, schema diagrams, and tags: `11px–12px`, `letter-spacing: 0.14em` uppercase.
- **Persian RTL (`Vazirmatn`, 400 / 500 / 600):**
  - Applied dynamically to Persian messages in **Ask Amir AI** (`dir="rtl"`, `lang="fa"`, `line-height: 1.85`).

---

## 5. Spacing & 12-Column Asymmetrical Grid
- **Max Container:** `max-w-[1360px]` with `px-5 sm:px-8 lg:px-12`
- **Vertical Rhythm:** `py-20 lg:py-28` per exhibition chapter, separated by crisp `1px` chrome rules.
- **Asymmetry:**
  - Hero: `lg:col-span-7` typographic thesis + immediate actions / `lg:col-span-5` *Intelligence Core* stage
  - Profile & Experience: `lg:col-span-4` sticky chapter rail / `lg:col-span-8` editorial ledger
  - Flagship Showcases: alternating `lg:col-span-6` technical dossier & `lg:col-span-6` bespoke system architecture schematic plate

---

## 6. Motion Guidelines
- **Choreography:** GSAP `ScrollTrigger` (`gsap.context` + `gsap.matchMedia`) drives restrained section reveals (`y: 22 -> 0`, `opacity: 0 -> 1`, `ease: 'power3.out'`), hairline horizontal draws (`scaleX: 0 -> 1`), and the scrubbed `scrollProxy` for *The Intelligence Core*.
- **Micro-interactions:** Lightweight CSS transitions (`180ms–240ms`) and Motion for drawer/modal polish.
- **No Scroll Hijacking:** Native browser scrolling remains 100% responsive.
- **Reduced Motion:** Under `prefers-reduced-motion: reduce`, GSAP animations are skipped and all elements render statically at full opacity with a static SVG/CSS *Intelligence Core* emblem.

---

## 7. Component Rules, Desktop/Mobile Strategy & Performance Budget
- **Zero Endless Rounded Cards:** Replace card walls with hairline exhibition rows, alternating showcase plates, and open typographic matrices.
- **Honest Media Policy:** Bespoke architectural schematic diagrams represent system data flows cleanly until real screenshots/video demos are added via `profile.json`. Pre-launch business prototypes (`VillaOne`, `VetGuard`, `Varaq`) are explicitly marked `Pre-launch · Not yet launched`.
- **Desktop (`1440x900`, `1280x800`):** Hero headline, positioning, all 3 CTAs (`Explore Projects`, `Ask Amir AI`, `Download CV`), recruiter telemetry strip, and *The Intelligence Core* sit cleanly above the fold.
- **Mobile (`390x844`):** Single-column layout, static lightweight *Intelligence Core* emblem (no mobile WebGL GPU drain), zero horizontal overflow, >= 44px touch targets.
- **Performance Budget:**
  - Lazy-load `three` in its own async chunk (`React.lazy`)
  - Cap WebGL DPR at `1.75`
  - Pause `requestAnimationFrame` via `IntersectionObserver` when scrolled past the Hero
  - Keep all semantic HTML, resume download, and *Ask Amir AI* 100% functional without WebGL.
