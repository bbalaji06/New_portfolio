# Bhupati Balaji Naidu — Developer Portfolio

A dark, minimal developer portfolio built with React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), and Lenis smooth scroll.

## Editing Content

All personal information, skills, projects, and stats live in `src/data/`:

- `src/data/profile.ts` — Name, tagline, bio, experience, education, certification, email, and social links (update the `TODO:` GitHub and LinkedIn URLs with your actual profile links).
- `src/data/skills.ts` — Grouped technical skills.
- `src/data/projects.ts` — Project cards (update `TODO:` repository or live demo links).
- `src/data/stats.ts` — Numeric highlights rendered with the count-up animation.

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run lint
npm run build
npm run preview
```

## Deployment

`npm run build` outputs a static site to `dist/`. You can deploy `dist/` directly to Vercel, Netlify, Cloudflare Pages, or GitHub Pages.
