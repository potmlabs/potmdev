# potmdev

Personal portfolio site — built with Next.js 16, Tailwind CSS v4, and Motion/GSAP for entrance animations.

## Stack

- **Framework** — Next.js 16 (Turbopack)
- **Styling** — Tailwind CSS v4, Radix Colors
- **Animation** — Motion, GSAP
- **Icons** — SVGR (auto-generated from `public/logos`)
- **Fonts** — Geist Sans & Geist Mono

## Getting started

```bash
pnpm install
pnpm dev
```

## Scripts

| Command          | Description                          |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start dev server (Turbopack)         |
| `pnpm build`     | Production build                     |
| `pnpm start`     | Start production server              |
| `pnpm icons`     | Regenerate icon components from SVGs |
| `pnpm lint`      | Run ESLint                           |
| `pnpm format`    | Format with Prettier                 |
| `pnpm typecheck` | Type-check with `tsc --noEmit`       |
