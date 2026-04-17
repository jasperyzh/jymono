# Agent Coding Guidelines

## Project Architecture

```
jy--monorepo/
├── packages--/           # Shared packages
│   ├── util/             # @jy/util - Utility functions (date, blog)
│   ├── components/       # @jy/components - Shared Astro components
│   ├── layouts/          # @jy/layouts - Shared layout components
│   ├── styles/           # @jy/styles - Shared styles
│   └── assets/           # @jy/assets - Shared assets
├── exp--/                # Experiments playground (Astro)
├── jycom--/              # Personal website (Astro + Vue + Tailwind)
└── node_modules/
```

## Build/Lint/Test Commands

### Root Commands (run from root `/`)

```bash
npm run test              # Run all tests (vitest run)
npm run test:watch        # Run tests in watch mode
npm run test packages--/util/util--date.test.ts  # Run single test file
npm run lint              # ESLint all files
npm run format            # Format with Prettier
npm run check            # Full check: format + lint + test
```

### Workspace Commands

```bash
# Experiment playground
cd exp-- && npm run dev          # Start dev server
cd exp-- && npm run build        # Production build
cd exp-- && npm run preview      # Preview build

# Personal website (jycom--)
cd jycom-- && npm run dev        # Start dev server
cd jycom-- && npm run build      # Production build

# Individual workspaces
npm run dev --workspace=exp
npm run dev --workspace=jycom--
```

## Code Style Guidelines

### General Principles

- **KISE**: Keep It Simple, Essential
- **DRY**: Don't Repeat Yourself
- Use foundational, minimal solutions over complex abstractions

### TypeScript

- Use strict TypeScript (`astro/tsconfigs/strict`)
- Explicit return types for exported functions
- Use interfaces for component props
- Avoid `any` - use `unknown` when type is unclear

### File Naming Convention

```
yymmdd-project_name--what_it_is.extension
Examples:
- 250217-util--date.ts
- 251130-component--Button.astro
- 260113-feature--new_feature.ts
```

### Astro Components

```astro
---
// Frontmatter: imports, types, logic
interface Props {
  title: string;
  variant?: "primary" | "secondary";
}
const { title, variant = "primary" } = Astro.props;
---

<!-- Template -->
<div class:list={["component", `variant-${variant}`]}>
  <slot name="header" />
  <main><slot /></main>
</div>

<!-- Styles -->
<style>
  .component {
    /* CSS scoped to component */
  }
</style>

<!-- Client scripts -->
<script>
  // Bundled client-side code
</script>
```

### Imports

```typescript
// Type imports
import type { SomeType } from "./types";

// Named imports from packages
import { parseDateYYMMDD } from "@jy/util";

// Astro components
import Layout from "@packages--/layouts/Layout--AstroBasics.astro";

// Named exports preferred over default exports
```

### CSS Approach

- **Classless CSS**: Prefer vanilla CSS over Tailwind
- Use CSS custom properties (variables) for theming
- CSS nesting is supported (modern browsers)
- Use `<style is:inline>` for global styles
- Use `<style>` (scoped) for component styles
- Dark mode via `.dark` class on `<html>`

### Error Handling

```typescript
// Return null for invalid inputs rather than throwing
export function parseDateYYMMDD(value: string): Date | null {
  if (!isValidFormat(value)) return null;
  // ...
}

// Use try/catch for operations that may fail
async function fetchData() {
  try {
    const result = await someAsyncOperation();
    return result;
  } catch (error) {
    console.error("Operation failed:", error);
    return null;
  }
}
```

### Testing (Vitest)

```typescript
import { describe, it, expect } from "vitest";

describe("parseDateYYMMDD", () => {
  it("parses valid YYMMDD string format", () => {
    const result = parseDateYYMMDD("250217");
    expect(result).toBeInstanceOf(Date);
  });

  it("returns null for invalid format", () => {
    expect(parseDateYYMMDD("invalid")).toBeNull();
  });
});
```

### ESLint Configuration

- Uses `@eslint/js` + `typescript-eslint`
- `eslint-plugin-astro` for .astro files
- `eslint-config-prettier` disables conflicting rules
- Ignores: `dist/`, `node_modules/`, `.astro/`, `.env*`, `public/`

### Prettier Configuration

- Uses `prettier-plugin-astro` for .astro files
- Single quotes, semi-colons, 2-space indentation

## Common Patterns

### Shared Components

Components in `packages--/components/` are imported in workspaces:

```astro
import DarkMode from "@jy/components/DarkMode.astro"; import HotkeyManager from
"@jy/components/HotkeyManager.astro";
```

### Content Collections (Astro)

```typescript
// In src/content/config.ts
import { defineCollection, z } from "astro:content";

const sketches = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.string(),
  }),
});
```

### Environment Variables

- Store in `.env` (gitignored)
- Access via `import.meta.env.VAR_NAME`
- Never commit secrets

## VS Code Setup

Recommended extensions (see `.vscode/extensions.json`):

- Astro extension pack

## File Locations

- Tests: `packages--/util/**/*.test.ts` (Vitest configured here)
- Layouts: `packages--/layouts/`
- Components: `packages--/components/`
- Shared styles: `packages--/styles/`

<!-- BACKLOG.MD MCP GUIDELINES START -->

<CRITICAL_INSTRUCTION>

## BACKLOG WORKFLOW INSTRUCTIONS

This project uses Backlog.md MCP for all task and project management activities.

**CRITICAL GUIDANCE**

- If your client supports MCP resources, read `backlog://workflow/overview` to understand when and how to use Backlog for this project.
- If your client only supports tools or the above request fails, call `backlog.get_backlog_instructions()` to load the tool-oriented overview. Use the `instruction` selector when you need `task-creation`, `task-execution`, or `task-finalization`.

- **First time working here?** Read the overview resource IMMEDIATELY to learn the workflow
- **Already familiar?** You should have the overview cached ("## Backlog.md Overview (MCP)")
- **When to read it**: BEFORE creating tasks, or when you're unsure whether to track work

These guides cover:
- Decision framework for when to create tasks
- Search-first workflow to avoid duplicates
- Links to detailed guides for task creation, execution, and finalization
- MCP tools reference

You MUST read the overview resource to understand the complete workflow. The information is NOT summarized here.

</CRITICAL_INSTRUCTION>

<!-- BACKLOG.MD MCP GUIDELINES END -->
