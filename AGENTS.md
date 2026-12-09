# BuildersForce.ai — KT Handoff & LLM Engineering Guardrails

> **Read this entire document before making any change.**
> This file is the source of truth for contributors and LLM coding assistants working on `buildersforce.ai`.

---

## 1. Strict Rules (Non-Negotiable)

1. **Additive & UI-Only Policy**
   - **Do NOT refactor, rewrite, delete, or alter existing working code, architecture, routing, or core components.**
   - Only make **content additions** (e.g. new Case Studies, Accelerators, Insights/Blog posts, Partners, Team members) or **scoped UI additions** explicitly requested by the user.
   - If a requested feature can be done by adding data to `src/data/content.js`, **do not touch page/component code at all**.

2. **Theme, Palette & Formatting Lock**
   - **Never change** existing `:root` CSS variables, color palette, typography, spacing, border radii, or motion tokens in `src/styles.css`.
   - **Approved Palette (exact values only):**
     - Primary Navy: `--navy: #0A192F`, `--navy-light: #112240`
     - Brand Blue: `--blue: #2563EB`, `--blue-light: #EFF6FF`
     - Surfaces: `--white: #FFFFFF`, `--off-white: #F8FAFC`
     - Text / Borders: `--slate: #8892B0`, `--slate-dark: #495670`, `--border: #E2E8F0`
   - **Typography:** `Outfit` (`--font-main`) loaded in `index.html`. Do not import additional font families.
   - **Styling System:** Plain semantic CSS in `src/styles.css`. **Do NOT install** Tailwind CSS, MUI, Chakra, Bootstrap, Shadcn, or other UI/CSS frameworks.

3. **Banned Visual Patterns (No "AI-Generated" Clichés)**
   - **No pulsing-dot status pills** (e.g., `● LIVE`, `● ENTERPRISE AI ENGINEERING`, `● READY FOR DEMO`).
   - **No neon glows, dark-mode inversions, or rainbow gradients.** The site is a clean, daylight white/navy/blue architectural enterprise aesthetic.
   - **No placeholder / lorem ipsum / fake metrics.** Only use real verified copy and high-resolution SVG or transparent PNG assets.

4. **Responsive, Accessibility & Performance Bar**
   - Every addition must render cleanly with **zero horizontal overflow** and **zero overlapping elements** at:
     - Mobile: `390px`
     - Laptop / Desktop: `1024px` – `1440px`
     - Ultrawide: `2560px+`
   - Respect `prefers-reduced-motion: reduce`, include meaningful `alt` text on all images, and keep `npm run build` passing with zero errors.

---

## 2. Repository Map & File Ownership

### Safe to Edit (Content & Scoped UI Additions)
| File / Folder | Purpose |
|---|---|
| `src/data/content.js` | **Primary content file.** Add Case Studies (`WORK`), `ACCELERATORS`, `TEAM`, `DISCOVER` / `BUILD` / `OPERATE`, `BLOG_STUBS`, and `GLOBAL`. |
| `src/assets/` | High-resolution images & partner logos (`src/assets/partners/`). Prefer official SVGs or high-res transparent PNGs. |
| `src/pages/CaseStudies.jsx` | Renders `WORK` cards from `content.js`. |
| `src/pages/Accelerators.jsx` | Renders `ACCELERATORS` cards from `content.js`. |
| `src/pages/WhatWeThink.jsx` | Insights / articles page (currently "Insights coming soon", ready for articles when provided). |
| `src/pages/WhoWeAre.jsx` | Leadership & team cards from `TEAM`. |
| `src/components/PartnersBanner.jsx` | Home page full-width Partners marquee. **Rule:** Keep **Sarvam AI** anchored permanently in the left Strategic AI Partner spotlight; add new partners to `MARQUEE_PARTNERS`. |
| `src/styles.css` | Append **new, scoped classes at the bottom** only when needed for new UI. Never modify existing base rules or `:root` tokens. |

### Do Not Touch (Core Infrastructure & Existing Craft)
Do **not** modify these files unless explicitly instructed by the repository owner:
- `vercel.json` (SPA rewrite rules for Vercel)
- `vite.config.js`, `index.html`, `package.json`
- `src/App.jsx` (Lenis smooth scroll spine, route transitions, dynamic titles, `⌘K` listener)
- `src/components/BlueprintCanvas.jsx` (Hero interactive mesh)
- `src/components/CursorFollower.jsx` (Zero-re-render pointer glow & ring)
- `src/components/CommandPalette.jsx` (`⌘K` quick navigation)
- `src/components/Navbar.jsx` & `src/components/Footer.jsx`
- `src/components/InteractiveCard.jsx`, `MagneticButton.jsx`, `AnimatedMetric.jsx`, `PhaseStepper.jsx`, `FadeIn.jsx`

---

## 3. Reusable Components & Patterns

Always reuse the existing primitives so new UI matches the rest of the site automatically:

- **Section Reveal:** `<FadeIn delay={index * 90}>...</FadeIn>`
- **Interactive Surface (spotlight + subtle tilt):** `<InteractiveCard className="card">...</InteractiveCard>` (pass `tilt={false}` for wide/horizontal containers)
- **Buttons / Links:** `<MagneticButton to="/path" className="btn btn-primary">` or `className="btn btn-outline"`
- **Animated Numbers:** `<AnimatedMetric value="3x" />` (handles `%`, `x`, `<1%`, `Zero`, etc. with `tabular-nums`)
- **Layout Classes:** `.section`, `.section-light`, `.container`, `.grid-2`, `.grid-3`, `.eyebrow`, `.work-tag`, `.card`, `.work-card`

---

## 4. Common Tasks (Copy-Paste Schemas)

### Adding a New Case Study
Open `src/data/content.js` and append an object to the `WORK` array:
```js
{
  tag: 'Industry / Sector',
  title: 'Project or Client Name',
  description: 'Concise 2–3 sentence summary of the challenge, solution, and deployed outcome.',
  impact: [
    { metric: '3x', label: 'Cost Reduction' },
    { metric: '15+', label: 'Indic Languages' }
  ],
  // Either link to external press/page:
  link: 'https://example.com/article',
  linkText: 'Read Case Study',
  // OR mark as proprietary (omit link):
  // linkText: 'Proprietary Engagement',
  // isProprietary: true,
}
```
> Keep descriptions roughly 2–4 lines so side-by-side cards stay visually balanced. The `.work-card-footer` automatically aligns the metric dividers across columns.

### Adding a New Accelerator
Open `src/data/content.js` and append to `ACCELERATORS`:
```js
{
  title: 'AcceleratorName',
  description: 'Clear 2–3 sentence description of what the accelerator does and the enterprise value it delivers.',
}
```

### Adding a New Partner Logo to the Home Marquee
1. Save a high-resolution SVG or transparent PNG into `src/assets/partners/`.
2. Import it in `src/components/PartnersBanner.jsx` and add an entry to `MARQUEE_PARTNERS`.
3. Add a height-tuning class (`.partner-logo--<name>`) at the bottom of `src/styles.css` so it optically matches the other logos (`22px`–`52px` tall).
4. **Do not displace Sarvam AI** from the left featured spotlight.

---

## 5. Local Development, Testing & Deployment Workflow

- **Stack:** Vite 6 + React 18 + `react-router-dom` 7 + `lenis`.
- **Hosting & CI/CD:** GitHub (`main` branch) → **Vercel** (auto-deploys `https://www.buildersforce.ai/` in ~15 seconds). GoDaddy handles DNS only.

### Step-by-Step Workflow
```bash
# 1. Install dependencies (first time only)
npm install

# 2. Create a feature branch (never commit unreviewed changes directly to main)
git checkout main && git pull origin main
git checkout -b feat/your-change-name

# 3. Run locally and inspect at desktop (1280px+) and mobile (390px)
npm run dev

# 4. Verify production build passes with 0 errors before pushing
npm run build

# 5. Push branch and open a Pull Request against main
git add -A
git commit -m "feat: add <short description>"
git push -u origin feat/your-change-name
```

When you open the Pull Request on GitHub:
1. **Vercel automatically builds a live Preview URL** on the PR.
2. Verify the Preview URL on desktop and phone (check for overlaps, clipping, and console errors).
3. Once approved and merged into `main`, Vercel automatically deploys to **`https://www.buildersforce.ai/`** and you can delete the feature branch.
