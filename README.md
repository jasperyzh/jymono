# jy-- Monorepo

> A monorepo for all things jy - personal projects, experiments, and shared components. Built on the KISE (Keep It Simple, Essential) philosophy.

## Projects

| Project          | Description                                                    | Focus                                                |
| :--------------- | :------------------------------------------------------------- | :--------------------------------------------------- |
| `exp--`          | Experiments playground - creative coding, prototypes, sketches | Heavy JS/Canvas/P5.js - Do not import into `jycom--` |
| `jycom--`        | Personal website - blog, portfolio, digital garden             | Lightweight, static content                          |
| `@jy/util`       | Shared utility functions                                       | Date, blog, string helpers                           |
| `@jy/components` | Shared Astro components                                        | DarkMode, HotkeyManager, etc.                        |
| `@jy/layouts`    | Shared layout components                                       | Base layouts                                         |
| `@jy/styles`     | Shared styles                                                  | Tailwind base, CSS variables                         |
| `@jy/assets`     | Shared assets                                                  | Fonts, SVGs                                          |

## The 4 Pillars

This monorepo organizes content around 4 core pillars:

1. **Manifesto** - Core beliefs (Anti-Enshittification, Simplicity, Ownership)
2. **Tech** - Web development, Astro, DevOps
3. **Art** - Pen plotting, p5.js, geometry, generative art
4. **Music** - Strudel, Digitakt, music theory

## Quick Start

```bash
# Install dependencies
npm install

# Run all tests
npm run test

# Lint and format check
npm run check
```

## Development

```bash
# Start both workspaces (recommended)
# Using npm
npm run dev

# Using deno
deno run dev

# Start individual workspaces
npm run dev:exp    # Experiment playground (port 4321)
npm run dev:jycom  # Personal website (port 4322)

# Using deno for individual workspaces
deno run dev:exp
deno run dev:jycom
```

## Architecture Rules

### Content vs. Experiments

- **Writing/Blog** → `jycom--/src/content/` (Markdown)
- **Sketches/Art** → `exp--/src/pages/sketches/`
- **Tools** → `exp--/src/pages/tools/`

### Embedding Experiments in Blog

To showcase an `exp--` sketch in your `jycom--` blog post, use the `SketchEmbed` component:

```astro
import SketchEmbed from "@jy/components/SketchEmbed.astro";

<SketchEmbed
  url="http://localhost:4321/sketches/260113-kindergarten--roaster"
/>
```

### Styling Philosophy

- **HTML-first**: Use semantic HTML and CSS custom properties
- **Tailwind as utility**: Only use Tailwind classes for unique UI needs or grid layouts
- **Zero trackers**: The site ships with 0 analytics scripts (except user-added ones in Head)

## Principles

- **KISE**: Keep It Simple, Essential
- **DRY**: Don't Repeat Yourself
- Vanilla CSS over Tailwind (classless approach)
- Strict TypeScript
- Performance: 100/100 Lighthouse target

## Docs

All documentation is organized in [`docs/`](./docs/):

### Core Documentation
- [AGENTS.md](./docs/AGENTS.md) - Agent coding guidelines
- [STYLE_IMPORTS_GUIDE.md](./docs/STYLE_IMPORTS_GUIDE.md) - How to import CSS across workspaces
- [programming-preferences.md](./docs/programming-preferences.md) - Personal coding preferences

### Git Worktree Guides
- [git-worktree-guide.md](./docs/git-worktree-guide.md) - Git worktree for AI-agentic workflows
- [git-worktree-practice.md](./docs/git-worktree-practice.md) - Hands-on git worktree practice
- [git-worktree-quickref.md](./docs/git-worktree-quickref.md) - Quick reference card

### Hardware & Tools
- [guide--axidraw_axicli_hidden_line.md](./docs/guide--axidraw_axicli_hidden_line.md) - Pen plotter hidden line removal
- [guide--learning_agentic_coding.md](./docs/guide--learning_agentic_coding.md) - Learning agentic coding with Opencode
