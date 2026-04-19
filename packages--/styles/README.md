# @pi/styles

A monorepo-based CSS architecture focusing on native Tailwind CSS v4 and the KISE principle (Keep It Simple, Essential).

## Stack
- **Tailwind v4 (CSS First)**: Handles utility generation via `@import "tailwindcss"`. No config file.
- **Starwind Component Layer**: Provides swappable class definitions (`.sw-btn`, `.sw-card`).
- **Theming (Overlays)**: Project-specific logic using `@theme` overrides.

If you ever decide to swap to Bootstrap/etc., you just rewrite the `starwind/components/*` layer. Everything else is preserved.

## Usage
Simply import the base engine, then component layers, then your specific theme overlay in your framework's main CSS file.

See `docs/workflow.md`.
