# Amir Hossein Enayati — Personal AI Portfolio

Minimalist, high-speed personal portfolio for **Amir Hossein Enayati** (Applied AI Engineer & AI-Native Builder), deployed on **Cloudflare Workers with Static Assets** and powered by **Groq** (`POST /api/chat`) for the bilingual **Ask Amir AI** career assistant (English & Persian).

## Architecture

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React, Motion (`reducedMotion="user"`)
- **Knowledge Base:** `src/data/profile.json` + deterministic bilingual fallback `src/data/faqFallback.ts`
- **Backend / Edge API:** Cloudflare Worker (`worker/index.ts`)
  - `GET /api/health` — reports Worker readiness and whether `GROQ_API_KEY` is configured
  - `POST /api/chat` — validates input length (`<= 500` chars), enforces per-IP rate limiting, grounds Groq completions strictly in `src/data/profile.json`, streams SSE tokens, and falls back gracefully to `faqFallback.ts` if Groq is unavailable
  - Static assets served from `./dist` via Cloudflare Workers Static Assets (`not_found_handling: "single-page-application"`, `run_worker_first: ["/api/*"]`)

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Optional local Groq secret (never commit):**
   Create a `.dev.vars` file (ignored by Git) based on `.env.example`:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   GROQ_MODEL=llama-3.3-70b-versatile
   ```
   > Never prefix secrets with `VITE_` and never commit `.env` or `.dev.vars`.

3. **Run frontend dev server:**
   ```bash
   npm run dev
   ```

4. **Run full Cloudflare Worker + Static Assets locally:**
   ```bash
   npm run build
   npx wrangler dev
   ```

---

## Cloudflare Workers Deployment

1. **Authenticate Wrangler (one-time):**
   ```bash
   npx wrangler login
   ```

2. **Set the Groq API key securely as a Worker secret:**
   ```bash
   npx wrangler secret put GROQ_API_KEY
   ```

3. **Build and deploy:**
   ```bash
   npm run cf:deploy
   ```

4. **Change the Groq model:**
   Update `vars.GROQ_MODEL` in `wrangler.jsonc` (default: `llama-3.3-70b-versatile`) and redeploy.

---

## Adding Project Screenshots, Videos & Links Later

The portfolio is modular so visual assets and repositories can be added without redesigning any layout:

1. Place your screenshot or demo media inside `public/projects/` (for example, `public/projects/supportpilot.png`).
2. Open `src/data/profile.json` and add optional `media` and `links` fields to any item in `projects`:
   ```json
   {
     "id": "supportpilot-ai",
     "title": "SupportPilot AI",
     "media": {
       "imageUrl": "/projects/supportpilot.png",
       "alt": "SupportPilot AI omnichannel inbox prototype"
     },
     "links": {
       "githubUrl": "https://github.com/iamirenayati/supportpilot-ai",
       "liveDemoUrl": "https://demo.example.com"
     }
   }
   ```
3. `src/components/projects/ProjectCard.tsx` automatically renders the responsive `aspect-video` image preview and repository/demo links.

### Future Extension Slots
- **Cinematic 3D Hero:** Replace `src/components/hero/HeroStage.tsx` with a Three.js / React Three Fiber canvas without changing `HeroSection.tsx`.
- **GSAP Scroll Animations:** Replace or augment `src/components/ui/Reveal.tsx` (`motion/react` wrapper).
- **Custom Domain:** Attach a custom domain route in Cloudflare Workers dashboard or `wrangler.jsonc`.
