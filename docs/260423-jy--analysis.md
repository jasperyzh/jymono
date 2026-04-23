# jy-- Monorepo: Full Analysis & Restructuring Plan

**Date:** 2026-04-23
**Context:** Ruii analysis + user feedback

---

## What You're Building (Intent Documentation)

### jycom-- — Personal Blog + Portfolio
- **Purpose:** Digital garden, blog, portfolio site
- **Workflow:** Write in Obsidian (Vault__/blog--) → Symlink to Astro → Build → Deploy to Cloudflare
- **Tech:** Astro 5, Tailwind v4, Vue (contact form practice), Supabase (backend practice)
- **Current State:** Working but bloated with dependencies

### exp-- — Creative Experiments Playground
- **Purpose:** Daily creative coding experiments, penplotter sketches, tool building
- **Workflow:** Create sketch → Test → Archive → Showcase
- **Tech:** Astro 5, p5.js, Canvas, WebGL, JavaScript
- **Current State:** Functional but friction-heavy for daily creation

### packages-- — Shared Components & Utilities
- **Purpose:** Reusable components across jycom-- and exp--
- **Contains:**
  - `util/` — YYMMDD date format, blog utilities, clipboard, audio tools
  - `styles/` — Starwind CSS (origin of base-ui)
  - `components/` — Astro components (Button, Card, Badge)
  - `layouts/` — Base layouts
- **Current State:** Overlapping with base-ui, some utilities still needed

### axicli (exp--venv_axicli) — Penplotter Tooling
- **Purpose:** Hidden line processing for SVG → penplotter output
- **Key Feature:** Removes strokes obscured by fills (critical for penplotter efficiency)
- **Tech:** Python 3.12, axicli CLI, axidrawinternal library
- **Current State:** Working Python venv, no alternative found
- **Note:** This is the ONLY reliable way to get hidden line removal for AxiDraw penplotters

### base-ui — Design System
- **Purpose:** Standalone CSS component library (extracted from packages--)
- **Tech:** Tailwind v4, CSS custom properties, theme system
- **Current State:** Working, needs JY theme integration
- **Goal:** Replace custom CSS across jycom-- and exp--

---

## Archive vs Keep Decision Matrix

### 🗑️ Archive (move to .trash/)

| Item | Reason | Future Use |
|------|--------|------------|
| `form-supabase/` | Supabase practice, superseded by jycom-- Vue form | Future app at 1120pa-- |
| `packages--/components/` | Duplicated by Astro components in jycom--/exp-- | Reference only |
| `packages--/layouts/` | Duplicated by jycom--/src/layouts/ | Reference only |

### 📦 Keep (with documentation)

| Item | Reason | Notes |
|------|--------|-------|
| `packages--/util/` | YYMMDD date format, blog utilities, clipboard, audio | **Still needed** — unique utilities |
| `packages--/assets/` | Shared logos, fonts | Still referenced by both sites |
| `packages--/styles/` | Starwind CSS (base-ui origin) | **Keep until base-ui replicates design** |
| `exp--venv_axicli/` | Hidden line processing for penplotter | **Critical tool, no alternative found** |
| `canvas-sketch-master/` | Penplotter reference library | **Good reference for future projects** |

### 🔧 Migrate

| From | To | Why |
|------|----|-----|
| jycom-- Vue contact form | jycom--/src/components/Contact.vue | Keep as Supabase/PostgreSQL practice |
| packages--/util/date.js | jycom--/src/utils/ or packages--/util/ | YYMMDD format is unique to your workflow |

---

## exp-- + jycom--: Merge or Separate?

### Current State
- Both are separate Astro projects in monorepo
- jycom-- has Tailwind, Vue, Supabase (blog/portfolio)
- exp-- has no Tailwind, pure JS experiments (creative coding)
- Shared packages-- for components/utilities

### Option A: Keep Separate (Recommended)
**Pros:**
- Different purposes (blog vs experiments)
- Different tech stacks (Tailwind/Vue vs vanilla JS)
- Different deployment patterns (jycom-- → jasperyong.com, exp-- → exp.jasperyong.com)
- Cleaner dependency trees

**Cons:**
- Duplicated Astro configs
- Shared components need monorepo management

**Verdict:** ✅ Keep separate but unify them under one monorepo with shared packages--

### Option B: Merge into One Astro Project
**Pros:**
- Single codebase, single deploy
- Shared components easier

**Cons:**
- jycom-- is a blog (content-focused)
- exp-- is experiments (canvas, WebGL, heavy JS)
- Mixing them creates a messy, hard-to-maintain structure
- Different SEO requirements (blog vs portfolio)

**Verdict:** ❌ Don't merge — they serve different purposes

### Option C: exp-- as jycom-- Subdirectory
**Pros:**
- Single Astro project
- exp-- at /exp/ path

**Cons:**
- jycom-- becomes bloated with experiment dependencies
- SEO confusion (blog vs experiments mixed)
- Build times increase

**Verdict:** ❌ Don't merge — creates maintenance burden

---

## Frictionless Daily Workflow: exp--

### The Problem
> "Making each sketch into .astro gets messy pretty fast"

**Why it's messy:**
- .astro files mix HTML, CSS, JS in one file
- p5.js, WebGL, Canvas experiments need more space than .astro allows
- Astro build step adds friction for quick experiments

### The Solution: Zero-Config HTML Files

**Template:**
```html
<!-- exp--/public/dailies/260423-sketch--name.html -->
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>260423-sketch--name</title>
  <style>
    /* Sketch-specific styles */
  </style>
</head>
<body>
  <canvas id="sketch"></canvas>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.4/p5.min.js"></script>
  <script src="./260423-sketch--name.js"></script>
</body>
</html>
```

**JavaScript:**
```js
// exp--/public/dailies/260423-sketch--name.js
function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(0);
  // ... experiment code ...
}
```

**Workflow:**
```bash
# 1. Copy template
cp exp--/public/dailies/_template.html exp--/public/dailies/260423-sketch--name.html

# 2. Create JS file
touch exp--/public/dailies/260423-sketch--name.js

# 3. Open in browser
open exp--/public/dailies/260423-sketch--name.html

# 4. Write code → Refresh → Iterate

# 5. When done → Commit → Deploy
git add exp--/public/dailies/260423-sketch--name.*
git commit -m "feat(exp--): add 260423-sketch--name"
git push
```

**Zero build step, zero dependencies, instant feedback loop.**

---

## Penplotter Tooling: Hidden Line Processing

### The Problem
> "axicli hidden line feature is unique, no alternative found"

### Why Hidden Line Matters
- SVG exports from generative art contain overlapping strokes
- Penplotters draw EVERY stroke (even those hidden by fills)
- This wastes time, ink, and paper
- Hidden line removal = strokes obscured by fills are eliminated

### axicli's Approach
- Uses `axidrawinternal` library (Python)
- Processes SVG → removes hidden lines → outputs clean SVG
- Integrated with AxiDraw penplotter hardware

### Alternatives to Explore
1. **Inkscape Extensions** — `remove_hidden_lines.py` (Inkscape extension)
2. **SVG.js** — JavaScript library for SVG manipulation
3. **Custom Node.js CLI** — Write a JS version using `svg-parser` + `polygon-clipping`

### Recommendation
**Keep axicli for now** — it's proven, working, and unique. But document it properly:
```bash
# Install axicli (future reference)
python3 -m venv exp--venv_axicli
source exp--venv_axicli/bin/activate
pip install axicli

# Process SVG
axidraw hidden-line input.svg output.svg
```

---

## Recommended Next Steps

### Phase 1: Document & Archive (This Week)
1. Move `form-supabase/` → `.trash/form-supabase/`
2. Move `packages--/components/` → `.trash/components-astro-origin/`
3. Move `packages--/layouts/` → `.trash/layouts-origin/`
4. Document `packages--/util/` (YYMMDD, blog, clipboard utilities)
5. Document `exp--venv_axicli/` (hidden line processing)
6. Create exp-- daily workflow template

### Phase 2: base-ui Integration (Next Week)
1. Create JY theme in base-ui (`src/styles/themes/jy.css`)
2. Migrate jycom-- Tailwind tokens to base-ui theme
3. Test jycom-- with base-ui theme
4. Archive `packages--/styles/` once base-ui replicates design

### Phase 3: Frictionless Workflow (Next Month)
1. Implement exp-- zero-config HTML template
2. Create exp-- daily creation script
3. Document blog workflow (Obsidian → Astro → Deploy)
4. Test full pipeline (write → experiment → publish)

---

## Key Insights

### 1. Keep What's Unique
- YYMMDD date format (packages--/util/)
- Hidden line processing (exp--venv_axicli/)
- Starwind CSS (packages--/styles/) until base-ui replicates

### 2. Archive What's Duplicated
- Astro components (packages--/components/)
- Astro layouts (packages--/layouts/)
- Supabase practice (form-supabase/)

### 3. Simplify Daily Creation
- exp--: Zero-config HTML + JS files
- jycom--: Obsidian → Symlink → Astro → Deploy

### 4. Penplotter is Special
- axicli hidden line processing is unique
- Document it, keep it, but explore JS alternatives long-term

---

## Final Thought

> "Salvage what's useful, archive the rest, document why."

The jy-- monorepo is a living creative tool. It should be:
- **Frictionless** for daily experiments
- **Maintainable** for blog/portfolio updates
- **Documented** so future-you understands the decisions

Keep it simple. Keep it essential.
