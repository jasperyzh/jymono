# Monorepo Style Sharing Guide

> How to share CSS from `packages--/styles/` across all workspaces — zero copies.

## Architecture

```
jy--monorepo/
├── packages--/styles/          # ← Single source of truth
│   ├── tailwind--.css          #   Main entry (imports all others)
│   ├── tailwind--base.css      #   Tailwind v4 base + utilities
│   ├── tailwind--jy.css        #   Custom JY theme
│   ├── starwind--.css          #   Starwind component styles
│   └── prism--.css             #   Syntax highlighting
│
├── exp--/                      # ← Workspace: imports via alias
└── jycom--/                    # ← Workspace: imports via alias
```

**Rule: Never copy CSS files into a workspace. Always import from the shared location.**

---

## How to Import

### In `.astro` frontmatter (JS import)

```astro
---
import "@packages--/styles/tailwind--.css";
---
```

### In `<style>` blocks (`@reference`)

```astro
<style>
  @reference "@packages--/styles/tailwind--.css";

  .my-button {
    @apply rounded-lg bg-primary;
  }
</style>
```

Use `@reference`, not `@import`. `@reference` makes Tailwind directives available without duplicating the CSS into the output.

### In standalone `.css` files

```css
@reference "@packages--/styles/tailwind--.css";
```

---

## Required Config

Each workspace's `astro.config.mjs` needs two things:

### 1. The `@packages--` alias

```javascript
{
  vite: {
    resolve: {
      alias: {
        "@packages--": path.resolve(__dirname, "../packages--"),
      },
    },
  },
}
```

### 2. SSR `noExternal` for `@jy/*` packages

```javascript
{
  vite: {
    ssr: {
      noExternal: [
        "@jy/styles",
        "@jy/components",
        "@jy/layouts",
        "@jy/util",
      ],
    },
  },
}
```

This tells Vite to treat these monorepo packages as source code (not external bundle). Without it, Tailwind v4's plugin fails to resolve CSS imports from shared packages.

---

## CSS File Hierarchy

Only import `tailwind--.css`. It pulls in everything else:

```
tailwind--.css          (entry point)
├── tailwind--base.css    ← @import "tailwindcss"
├── starwind--.css        ← component styles
├── prism--.css           ← code highlighting
└── tailwind--jy.css      ← custom theme
```

---

## Do's and Don'ts

| ✅ Do | ❌ Don't |
|------|---------|
| Import from `@packages--/styles/` | Copy CSS into `src/styles/` |
| Edit only in `packages--/styles/` | Edit files in multiple places |
| Use `tailwind--.css` entry only | Import individual files |
| Use `@reference` in `<style>` | Use `@import` in `<style>` |
| Clear cache after config change | Stale `.astro/` or `node_modules/.vite/` |

---

## Troubleshooting

### `ENOENT: no such file or directory, open '.../src/styles/tailwind--.css'`

**Cause:** A file is still using an old import path that resolves to a non-existent local directory.

**Fix:** Search for all references and standardize:

```bash
grep -rn "tailwind--.css" ./src/
```

Replace **all** of these with the monorepo path:

| ❌ Pattern | ✅ Replacement |
|-----------|---------------|
| `@/styles/tailwind--.css` | `@packages--/styles/tailwind--.css` |
| `@jy/styles/tailwind--.css` | `@packages--/styles/tailwind--.css` |
| `../../styles/tailwind--.css` | `@packages--/styles/tailwind--.css` |
| `../styles/tailwind--.css` | `@packages--/styles/tailwind--.css` |

### Styles not updating after editing `packages--/styles/`

```bash
# Clear caches and restart
rm -rf .astro/ node_modules/.vite/
npm run dev
```

### `@apply` doesn't work

You used `@import` instead of `@reference`:

```css
/* ❌ Bundles entire CSS into this component */
@import "@packages--/styles/tailwind--.css";

/* ✅ Makes directives available without duplication */
@reference "@packages--/styles/tailwind--.css";
```

---

## Why `@packages--` instead of `@jy/styles`?

The `@jy/styles` NPM package works for JS imports but Tailwind CSS v4's Vite plugin (`@tailwindcss/vite`) resolves CSS imports by walking the filesystem relative to the importing file. With symlinked monorepo packages, this can produce wrong paths.

The `@packages--` Vite alias provides a direct absolute filesystem path that resolves unambiguously.

---

## Quick Reference

| Context | Import Pattern |
|---------|---------------|
| `.astro` frontmatter | `import "@packages--/styles/tailwind--.css"` |
| `<style>` block | `@reference "@packages--/styles/tailwind--.css"` |
| `.css` file | `@reference "@packages--/styles/tailwind--.css"` |
