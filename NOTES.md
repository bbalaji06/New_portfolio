# Implementation Notes

Deviations and adaptations from `GUID.md`:

1. **Workspace root**: Scaffolded the Vite `react-ts` template into the existing `porfolio_2` workspace root alongside `GUID.md` and `RESUME.md` instead of a nested `portfolio/` folder.
2. **Resume integration (`src/data/profile.ts` & `src/components/sections/About.tsx`)**: Added structured `experience`, `education`, and `certifications` fields in `profile.ts` and rendered them in the right column of `About.tsx` so all details from `RESUME.md` (Botivate Services LLP internship, B.Tech CSE at SSIPMT with CGPA 7.61, and IIT Bombay AWS Workshop) are represented without inventing content.
3. **Remaining `TODO:` markers**: `RESUME.md` contained placeholder URLs for GitHub (`https://github.com/`) and LinkedIn (`https://www.linkedin.com/`), and did not include repository URLs for Text2SQL or Lynq. Those links retain `TODO:` comments in `src/data/profile.ts` and `src/data/projects.ts` so they can be replaced with the exact profile/repo URLs.
4. **Linter**: Vite's current `react-ts` template uses `oxlint` (`npm run lint`) instead of ESLint.
5. **TypeScript 7 & lucide-react**: Removed deprecated `baseUrl` from `tsconfig.app.json` (TypeScript 7 TS5102), and added inline SVG `GitHubIcon` / `LinkedInIcon` components in `src/components/ui/Icons.tsx` since brand icons were removed in newer `lucide-react` releases.
