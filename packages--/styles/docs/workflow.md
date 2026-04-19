# Styling Workflow

1. Start by importing Tailwind and the core variables (`styles.css`).
2. Do not pollute `src/` inside individual packages with custom CSS components if those components span multiple apps.
3. Put shared components here under `starwind/components`.
4. Overrides for specific clients go under `themes/`.
5. Keep it framework agnostic! `styles` is pure `.css`.
