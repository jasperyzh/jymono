# @jy/styles

Monorepo shared Tailwind CSS styles following a 2-layer architecture.

## Architecture

### Layer 1: `tailwind--base.css`

**Foundation layer** with Tailwind v4 defaults + personal overrides:

- Imports `tailwindcss` (v4 modern single import)
- Typography scale, universal colors, fonts
- Base resets and classless styling
- Minimal structural components

**Usage:**

```css
@import "@jy/styles/tailwind--base.css";
```

### Layer 2: `tailwind--jy.css`

**Brand layer** with JY-specific design tokens:

- Golden Ratio (`--GR: 1.618`) spacing and typography
- Wendy Neue font
- Personal color palette (black, 2a, grey, red, blue, yellow, green, milk)
- The "JY" Card System with semantic skins
- Texture overlays (.texture--, .noise--)
- Golden Ratio grid utilities

**Usage:**

```css
@import "@jy/styles/tailwind--jy.css";
```

### Combined: `tailwind--.css`

**All-in-one entry point** (recommended):

```css
@import "@jy/styles/tailwind--.css";
```

This imports both layers in the correct order.

## Usage in Projects

### In Astro Layout (Global styles)

```astro
---
import "@jy/styles/tailwind--.css";
---
```

### In Component Styles (@reference)

For scoped styles that need access to design tokens:

```astro
<style>
  @reference "@jy/styles/tailwind--.css";

  .my-component {
    color: var(--color-milk);
    margin-bottom: calc(var(--GRrem) * 2);
  }
</style>
```

## Projects Using This

- `jycom--` - Personal blog
- `exp--` - Experiments playground

## Golden Ratio Utilities

Custom utilities using Tailwind v4's `@utility` directive (underscores instead of dashes for valid CSS identifiers):

| Class                  | Purpose                     |
| :--------------------- | :-------------------------- |
| `grid_`                | Base grid (1 column, gap-4) |
| `grid_content_sidebar` | Golden ratio: 61.8% / 38.2% |
| `grid_sidebar_content` | Golden ratio: 38.2% / 61.8% |
| `margin_`              | Golden ratio margins        |
| `padding_`             | Special spacing padding     |

**Note:** Underscores are used instead of double-dashes (e.g., `grid_` not `grid--`) because Tailwind v4 requires alphanumeric utility names.

## Tailwind v4 Notes

- Uses modern `@import "tailwindcss"` syntax (not the old 3-import pattern)
- Layers are handled automatically by Tailwind v4
- `@reference` allows using theme tokens without duplicating CSS output
- Custom utilities must use alphanumeric names (no `--` suffix)
