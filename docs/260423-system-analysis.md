# jy-- System Analysis & KISE Restructuring Plan

**Date:** 2026-04-23
**Source:** Ruii + Gemini analysis
**Status:** In Progress

---

## Current State

### Architecture Map
```
jy--/ (monorepo)
├── jycom--/           ← Personal website + blog (jycom--)
│   ├── Astro 5, Tailwind v4
│   ├── Custom CSS: tailwind--.css, tailwind--basic.css, tailwind--jy.css
│   ├── Blog content: symlinked from Vault__/blog--
│   └── ~500MB package-lock (heavy deps: vue, supabase, embla-carousel)
│
├── exp--/             ← Creative experiments playground
│   ├── Astro 5 (no Tailwind)
│   ├── public/dailies/ ← Daily JS sketches (p5js, canvas, webgl)
│   ├── src/pages/sketch/ ← Astro-rendered art pieces
│   ├── src/pages/tools/ ← Utility tools (color palette, pomodoro, etc.)
│   └── Projects__/ ← Penplotting SVG outputs
│
├── packages--/        ← SHARED COMPONENTS (origin of base-ui)
│   ├── components/ ← Astro components (Button, Card, Badge, etc.) ← DUPLICATE OF base-ui
│   ├── styles/ ← Starwind CSS (forms, modals, nav) ← DUPLICATE OF base-ui
│   ├── util/ ← Shared utilities (blog, date, clipboard)
│   └── layouts/ ← Base layouts
│
└── base-ui/           ← NEW design system (extracted from packages--)
    └── Now standalone, should REPLACE packages--/styles/ + packages--/components/
```

### Problems Identified

#### 1. Style Duplication (🔴 Critical)
- `packages--/styles/starwind/` is the **origin** of base-ui CSS
- `jycom--/src/tailwind--*.css` has custom tokens that overlap with base-ui
- `packages--/components/` has Astro components (Button, Card, Badge) that **duplicate base-ui**
- Result: 3 separate styling systems competing for control

#### 2. jycom-- Bloat (🟡 High)
- 500MB package-lock with heavy deps (vue, supabase, embla-carousel, tailwind-variants)
- Custom Tailwind config that should be replaced by base-ui
- Vue integration for contact form (overkill for a blog)
- Dead code in Layout.astro (commented-out sections)

#### 3. exp-- Friction (🟡 Medium)
- No frictionless daily creation workflow
- Sketches live in mixed locations (`public/dailies/`, `src/pages/sketch/`, `Projects__/`)
- No standard template for "new daily experiment"
- `_exp--practices/_archived/` should be `.trash/` or archived properly

#### 4. Blog Workflow (🟢 Working but fragile)
- `Vault__/blog--/` → symlinked → `jycom--/src/content/blog/`
- `scripts/dev.sh` creates symlinks on `npm run dev`
- `scripts/prebuild.sh` rsyncs for CI/CD
- Works but: fragile symlink setup, no validation, no draft workflow docs

---

## KISE Restructuring Plan

### Phase 1: Archive Legacy Styling (Immediate)

**Archive `packages--/`:**
```bash
# Move old styles to .trash (they're the origin of base-ui, keep for reference)
mv packages--/styles .trash/styles-starwind-origin/
mv packages--/components .trash/components-astro-origin/
mv packages--/layouts .trash/layouts-origin/

# Keep packages--/util/ (still needed for blog/date utilities)
# Keep packages--/assets/ (shared logos, fonts)
```

**Migrate jycom-- to base-ui:**
```
jycom--/
├── Remove: tailwind--.css, tailwind--basic.css, tailwind--jy.css
├── Replace: @base-ui/styles.css import
├── Symlink: base-ui → ../../base-ui (monorepo link)
└── Theme: jy theme in base-ui/src/styles/themes/jy.css
```

### Phase 2: Create "JY Theme" in base-ui

```css
/* base-ui/src/styles/themes/jy.css */
[data-theme="jy"] {
  --font-family-sw-sans: 'Wendy-Neue', system-ui, sans-serif;
  --font-family-sw-mono: 'JetBrains Mono', monospace;

  /* JY color palette */
  --color-sw-primary: #cca560;       /* yellow */
  --color-sw-primary-hover: #e0b86e;
  --color-sw-neutral-100: #e3edef;   /* milk */
  --color-sw-neutral-200: #eaeaea;   /* light */
  --color-sw-neutral-300: #818181;   /* greylight */
  --color-sw-neutral-400: #595959;   /* grey */
  --color-sw-neutral-500: #2a2a2a;   /* 2a */
  --color-sw-neutral-600: #131313;   /* black */
  --color-sw-neutral-700: #0a0a0a;
  --color-sw-neutral-800: #050505;
  --color-sw-neutral-900: #000000;

  /* Accent colors for badges/tags */
  --color-sw-accent-red: #dc725a;
  --color-sw-accent-blue: #3e87ae;
  --color-sw-accent-green: #0bd8b6;
}
```

### Phase 3: Frictionless Daily Experiment Workflow

**Goal:** Create new experiment in < 30 seconds

```bash
# One command to scaffold a new daily experiment
cd jy--/exp--
npx degit jasperyzh/exp-template new-skeleton

# Or simpler: cp a template
cp src/pages/_exp--template/* src/pages/sketch/260423-sketch--name/
```

**Template Structure:**
```
exp--/src/pages/sketch/260423-sketch--name/
├── index.astro          ← Wrapper page (title, description, canvas embed)
├── sketch.js            ← Main p5js/canvas code
├── sketch.css           ← Optional custom styles
└── README.md            ← Notes, process, links
```

**Alternative: Zero-config dailies**
```
exp--/public/dailies/260423-sketch-name.html  ← Single HTML file
exp--/public/dailies/260423-sketch-name.js    ← Script (auto-loaded)
```

### Phase 4: Blog Workflow Documentation

**Create `/home/matsu/Desktop/jy--/docs/blog-workflow.md`:**
```markdown
# Blog Workflow

## Write
1. Create note in Obsidian: `Vault__/blog--/2026/260423-title-of-post.md`
2. Add frontmatter:
   ```yaml
   ---
   title: Title of Post
   category: Tech
   tags: javascript, astro
   draft: true
   pubDate: 260423
   ---
   ```

## Publish
1. Set `draft: false` in Obsidian
2. `cd jycom-- && npm run build`
3. Deploy

## Symlink Setup
- Local dev: `npm run dev` (auto-symlinks Vault__/blog-- → src/content/blog)
- CI/CD: `scripts/prebuild.sh` (rsyncs Vault__/blog-- → src/content/blog)
```

### Phase 5: Clean exp-- Structure

```
exp--/
├── public/
│   ├── dailies/         ← Daily JS experiments (p5js, canvas)
│   ├── lib/             ← External libraries (p5.js, lil-gui)
│   └── assets/          ← Shared assets
├── src/
│   ├── pages/
│   │   ├── sketch/      ← Astro-rendered art pieces
│   │   ├── tools/       ← Utility tools
│   │   └── index.astro  ← Landing page
│   └── layouts/         ← Exp-specific layouts
├── Projects__/          ← Penplotting outputs (SVG)
├── _templates/          ← Experiment templates (was _exp--template)
└── .trash/              ← Archived experiments (was _exp--practices/_archived)
```

---

## What to Archive vs Keep

### Archive (move to .trash/)
| Item | Reason |
|------|--------|
| `packages--/styles/` | Origin of base-ui, now redundant |
| `packages--/components/` | Duplicated by base-ui + Astro components |
| `packages--/layouts/` | Migrate to jycom--/src/layouts/ |
| `jycom--/src/tailwind--*.css` | Replace with base-ui theme |
| `exp--/src/pages/_exp--practices/_archived/` | Move to `.trash/` |
| `exp--/src/pages/_exp--practices/` | Empty, remove |
| `exp--/src/MobileMenu--.astro` | Duplicate of packages-- version |
| `canvas-sketch-master/` | Unused template |
| `exp--venv_axicli/` | Dead Python venv |
| `form-supabase/` | Unused Supabase form |

### Keep (refactor if needed)
| Item | Reason |
|------|--------|
| `packages--/util/` | Shared utilities (blog, date, clipboard) |
| `packages--/assets/` | Shared logos, fonts |
| `jycom--/src/content.config.ts` | Blog content schema |
| `jycom--/scripts/` | Dev/build workflows (symlink + rsync) |
| `exp--/public/dailies/` | Daily experiments |
| `exp--/Projects__/` | Penplotting outputs |
| `jycom--/src/pages/blog/` | Blog routes |

### Migrate
| From | To |
|------|----|
| `jycom--/src/tailwind--jy.css` tokens | `base-ui/src/styles/themes/jy.css` |
| `packages--/components/` Astro files | `jycom--/src/components/` or base-ui wrappers |

---

## KISE Principles Applied

### Simple
- **One styling system:** base-ui replaces all custom CSS
- **One theme file:** `jy.css` in base-ui for JY branding
- **One template:** Standard experiment template

### Essential
- **Keep:** util functions, assets, blog content, experiments
- **Archive:** Duplicate styles/components, dead code, unused templates
- **Remove:** Vue dependency (contact form can be vanilla JS)

### Frictionless Daily Workflow
- **exp--:** `cp` template → write code → commit
- **blog:** Write in Obsidian → `npm run build` → deploy
- **both:** base-ui provides consistent styling with zero config

---

## Implementation Order

1. ✅ **Phase 1:** Archive legacy styling (packages--/styles, components)
2. ✅ **Phase 2:** Create JY theme in base-ui
3. ✅ **Phase 3:** Migrate jycom-- to base-ui
4. ✅ **Phase 4:** Create experiment template for exp--
5. ✅ **Phase 5:** Clean exp-- structure + docs
6. ✅ **Phase 6:** Document blog workflow

---

*Analysis by Ruii, based on KISE philosophy and Gemini 3.1 Pro review.*
