# Developer Portfolio: Build Guide (for a coding agent)

This document is the build spec for a responsive developer portfolio with a dark, minimal look, terminal-style accents, and polished scroll animations. It is written for a coding agent: follow the phases in order, run the verification step at the end of each phase, and do not skip ahead.

---

## 0. How to use this guide

1. Read the whole document once before writing any code.
2. Work phase by phase (Section 4 onward). Each phase ends with a **Verify** list. Do not start the next phase until every item passes.
3. Commit after each phase with a clear message (`git commit -m "phase 3: layout and sections"`).
4. When something here conflicts with what you see in the repo (a newer API, a changed package name), check the official docs for that package and prefer the current documented approach. Then note the deviation in `NOTES.md`.
5. Never invent personal content (name, bio, projects, links). Use the placeholders in `src/data/` and mark them with `TODO:` comments so the owner can replace them.

---

## 1. Goals

- A single-page portfolio: Hero, About, Skills, Projects, Stats, Contact.
- Looks and works well from **360px phones to 1440px+ desktops**.
- Smooth scrolling and scroll-driven animation that feels premium but never blocks content.
- Fast (Lighthouse 90+ in every category), accessible (WCAG AA), and respects `prefers-reduced-motion`.
- Easy to update: all content lives in `src/data/`, not inside components.

**Visual direction:** Dark Minimal with terminal accents. Near-black background, one lime accent, monospace headings, `//` section labels, a blinking cursor in the hero, thin 1px borders instead of heavy shadows.

---

## 2. Tech stack

| Concern            | Choice                                   | Notes |
|--------------------|------------------------------------------|-------|
| Framework          | **React 19** + **TypeScript**            | Scaffolded with Vite |
| Build tool         | **Vite** (`react-ts` template)           | Needs Node.js 22+ (Vite requires at least 20.19 or 22.12) |
| Styling            | **Tailwind CSS v4**                      | CSS-first config with `@theme`, via the `@tailwindcss/vite` plugin. No `tailwind.config.js`, no PostCSS config |
| Animation          | **Motion** (`motion/react`)              | The package formerly called Framer Motion. Handles reveals, scroll-linked effects, progress bar, parallax |
| Smooth scroll      | **Lenis** (`lenis` + `lenis/react`)      | Use `ReactLenis` with the `root` prop |
| Icons              | **lucide-react**                         | Tree-shakeable |
| Class utilities    | **clsx** + **tailwind-merge**            | For a `cn()` helper |
| Fonts              | **@fontsource-variable/inter** and **@fontsource-variable/jetbrains-mono** | Self-hosted, no external font requests |
| Optional           | **GSAP** + **@gsap/react**               | Only if Motion cannot do a specific effect. Do not add it by default |

### Do not use (deprecated or outdated)

- `@studio-freight/lenis` and `@studio-freight/react-lenis` (renamed to `lenis`; use `lenis/react`)
- `framer-motion` for new code (use `motion` and import from `motion/react`)
- `create-react-app`
- Tailwind v3 patterns: `tailwind.config.js`, `postcss.config.js`, `@tailwind base/components/utilities` directives
- `localStorage` for anything important (this is a static site and does not need it)

### Version policy

Install with `@latest` (or no tag) and let the lockfile pin versions. Before installing, you may confirm current versions with `npm view <package> version`. Do not copy version numbers from old tutorials.

---

## 3. Agent rules

**Do**
- Write mobile-first CSS: base styles for phones, then `sm:`, `md:`, `lg:`, `xl:` to enhance.
- Use semantic HTML (`header`, `nav`, `main`, `section`, `footer`, one `h1`, `h2` per section).
- Animate only `transform` and `opacity`.
- Keep components small and typed. Props get explicit TypeScript types.
- Keep all copy, links, and project data in `src/data/`.
- Run `npm run build` and `npm run lint` at the end of every phase.

**Do not**
- Hardcode colors or fonts in components. Use theme tokens (`bg-canvas`, `text-fg`, `text-accent`).
- Use fixed pixel widths for layout. Use `max-w-*`, `w-full`, grid, and flex.
- Use `100vh` for full-height sections. Use `min-h-dvh` (accounts for mobile browser bars).
- Add heavy dependencies for tiny effects.
- Animate layout properties (`width`, `height`, `top`, `left`).
- Leave `console.log` calls, unused imports, or commented-out code behind.

---

## 4. Phase 1: Scaffold the project

```bash
npm create vite@latest portfolio -- --template react-ts
cd portfolio
npm install

# Styling
npm install tailwindcss @tailwindcss/vite

# Animation and scroll
npm install motion lenis

# UI helpers
npm install lucide-react clsx tailwind-merge

# Fonts (self-hosted)
npm install @fontsource-variable/inter @fontsource-variable/jetbrains-mono

git init && git add -A && git commit -m "phase 1: scaffold"
```

### Configure Vite (`vite.config.ts`)

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
```

If TypeScript complains about `node:path` or `__dirname`, run `npm install -D @types/node`.

### Configure the path alias (`tsconfig.app.json`)

Add inside `compilerOptions`:

```json
"baseUrl": ".",
"paths": { "@/*": ["./src/*"] }
```

### Verify
- [ ] `npm run dev` starts and shows the default Vite page
- [ ] `npm run build` succeeds
- [ ] `import { cn } from "@/lib/cn"` style imports resolve (test after Phase 2)

---

## 5. Phase 2: Tailwind theme and global styles

Replace the contents of `src/index.css` with the following. Tailwind v4 is configured in CSS, not in a JS config file.

```css
@import "tailwindcss";

@theme {
  --color-canvas: #0b0b0f;
  --color-surface: #14141a;
  --color-line: #23232b;
  --color-fg: #e6e6e6;
  --color-muted: #8a8a94;
  --color-accent: #b6ff3b;

  --font-sans: "Inter Variable", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono Variable", ui-monospace, SFMono-Regular, monospace;
}

@layer base {
  html {
    background: var(--color-canvas);
    color-scheme: dark;
    scroll-padding-top: 5rem;
  }
  body {
    @apply bg-canvas font-sans text-fg antialiased;
    overflow-x: clip;
  }
  ::selection {
    background: var(--color-accent);
    color: var(--color-canvas);
  }
  :focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
  }
}

@keyframes blink {
  50% { opacity: 0; }
}
```

These tokens generate utilities automatically: `bg-canvas`, `bg-surface`, `border-line`, `text-fg`, `text-muted`, `text-accent`, `font-sans`, `font-mono`.

### Entry file (`src/main.tsx`)

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "lenis/dist/lenis.css";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

### Helper (`src/lib/cn.ts`)

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### Verify
- [ ] Page background is near-black and text is light
- [ ] A test element with `font-mono text-accent` renders in JetBrains Mono, lime
- [ ] No horizontal scrollbar at 360px width

---

## 6. Phase 3: Structure and content data

### Folder structure

```
src/
├── components/
│   ├── layout/        Navbar.tsx, Footer.tsx, SectionShell.tsx
│   ├── motion/        SmoothScroll.tsx, ScrollProgress.tsx, Reveal.tsx,
│   │                  Stagger.tsx, CountUp.tsx, ParallaxImage.tsx
│   ├── sections/      Hero.tsx, About.tsx, Skills.tsx, Projects.tsx,
│   │                  ProjectsHorizontal.tsx, Stats.tsx, Contact.tsx
│   └── ui/            Button.tsx, Card.tsx, Tag.tsx
├── data/              profile.ts, skills.ts, projects.ts, stats.ts
├── hooks/             useTypewriter.ts, useActiveSection.ts
├── lib/               cn.ts
├── App.tsx
├── main.tsx
└── index.css
```

### Content data (placeholders; the owner will replace these)

`src/data/profile.ts`

```ts
export const profile = {
  name: "Your Name", // TODO: replace
  role: "Full-stack developer",
  tagline: "Building fast, clean web apps.", // TODO: replace
  bio: "TODO: two or three sentences about you.",
  email: "you@example.com", // TODO
  links: {
    github: "https://github.com/your-handle", // TODO
    linkedin: "https://linkedin.com/in/your-handle", // TODO
  },
};
```

`src/data/projects.ts`

```ts
export type Project = {
  title: string;
  description: string;
  stack: string[];
  live?: string;
  repo?: string;
  image?: string; // path under /public, optional
};

export const projects: Project[] = [
  { title: "Project one", description: "TODO: what it does.", stack: ["React", "Node"], repo: "#" },
  { title: "Project two", description: "TODO: what it does.", stack: ["Python", "API"], repo: "#" },
  { title: "Project three", description: "TODO: what it does.", stack: ["TypeScript"], repo: "#" },
];
```

Create `skills.ts` (grouped: Languages, Frontend, Backend, Tools) and `stats.ts` (`{ label, value, suffix? }`) the same way.

### Section wrapper (`components/layout/SectionShell.tsx`)

```tsx
import { cn } from "@/lib/cn";

type Props = {
  id: string;
  label: string; // shown as "// label"
  title: string;
  className?: string;
  children: React.ReactNode;
};

export function SectionShell({ id, label, title, className, children }: Props) {
  return (
    <section
      id={id}
      className={cn("mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28 lg:py-32", className)}
    >
      <p className="mb-3 font-mono text-sm text-muted">// {label}</p>
      <h2 className="mb-10 font-mono text-3xl font-medium sm:text-4xl">{title}</h2>
      {children}
    </section>
  );
}
```

### Verify
- [ ] All data files exist, typed, with `TODO:` markers
- [ ] No content strings are hardcoded inside section components (they read from `src/data/`)
- [ ] `npm run build` passes with no TypeScript errors

---

## 7. Phase 4: Animation foundation

### 7.1 Smooth scroll (`components/motion/SmoothScroll.tsx`)

Skip smooth scrolling for users who prefer reduced motion.

```tsx
import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.1 }}>
      {children}
    </ReactLenis>
  );
}
```

Motion's `useScroll` reads the real scroll position, so it works with Lenis without extra wiring.

### 7.2 App shell (`src/App.tsx`)

```tsx
import { MotionConfig } from "motion/react";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Stats } from "@/components/sections/Stats";
import { Contact } from "@/components/sections/Contact";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Stats />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </MotionConfig>
  );
}
```

`MotionConfig reducedMotion="user"` makes Motion automatically disable transform and layout animations for users with reduced motion enabled.

### 7.3 Scroll progress bar

```tsx
import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
    />
  );
}
```

### 7.4 Reveal (fade up on enter)

```tsx
import { motion } from "motion/react";

type Props = { children: React.ReactNode; delay?: number; y?: number; className?: string };

export function Reveal({ children, delay = 0, y = 32, className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

### 7.5 Stagger (cards, skill chips)

```tsx
import { motion } from "motion/react";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} variants={item}>{children}</motion.div>;
}
```

### 7.6 Count-up number

```tsx
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) { setValue(to); return; }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return <span ref={ref}>{value.toLocaleString()}{suffix}</span>;
}
```

### 7.7 Parallax image

```tsx
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function ParallaxImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.img src={src} alt={alt} loading="lazy" style={{ y, scale: 1.15 }} className="h-full w-full object-cover" />
    </div>
  );
}
```

### Verify
- [ ] Scrolling feels smooth (Lenis active)
- [ ] The lime progress bar fills from 0 to 100% across the page
- [ ] With "Reduce motion" enabled in the OS, there is no smooth scroll and no movement animations (content still appears)
- [ ] No console errors or warnings

---

## 8. Phase 5: Build the sections

### 8.1 Navbar

Requirements:
- Fixed at the top, `backdrop-blur`, 1px bottom border (`border-line`).
- Left: `~/yourname` in `font-mono text-accent`. Right: links to `#about`, `#skills`, `#projects`, `#contact`.
- **Hides on scroll down, shows on scroll up** (use `useScroll` + `useMotionValueEvent`, animate `y`).
- **Active link highlight** using an `IntersectionObserver` hook (`useActiveSection`).
- **Mobile (below `md`)**: links collapse into a menu button with `aria-expanded` and `aria-controls`. The menu panel animates with `AnimatePresence`. Close on link click and on `Escape`. Touch targets are at least 44px tall.

Hide-on-scroll pattern:

```tsx
const { scrollY } = useScroll();
const [hidden, setHidden] = useState(false);

useMotionValueEvent(scrollY, "change", (y) => {
  const prev = scrollY.getPrevious() ?? 0;
  setHidden(y > prev && y > 120);
});

// <motion.header animate={{ y: hidden ? "-100%" : 0 }} transition={{ duration: 0.3 }} ... />
```

Keep the header visible while the mobile menu is open.

### 8.2 Hero

- `min-h-dvh`, content vertically centered, left-aligned on mobile and desktop.
- Line 1: `$ whoami` in `font-mono text-accent`.
- Line 2: name as the `h1`, `font-mono`, fluid size: `text-4xl sm:text-6xl lg:text-7xl`.
- Line 3: tagline **typed out** by the `useTypewriter` hook, with a blinking cursor.
- Two buttons: primary "view projects" (accent background, dark text) and secondary "contact me" (1px border). Stack vertically on phones, side by side from `sm:` up.
- Entry animation: stagger the lines in with `Stagger` / `StaggerItem`.

Typewriter hook (`hooks/useTypewriter.ts`):

```ts
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function useTypewriter(text: string, speed = 40) {
  const reduce = useReducedMotion();
  const [out, setOut] = useState(reduce ? text : "");

  useEffect(() => {
    if (reduce) { setOut(text); return; }
    let i = 0;
    setOut("");
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, reduce]);

  return out;
}
```

Usage (accessible: screen readers get the full text, not letter by letter):

```tsx
const typed = useTypewriter(profile.tagline);

<p className="font-mono text-base text-muted sm:text-lg">
  <span className="sr-only">{profile.tagline}</span>
  <span aria-hidden="true">
    {typed}
    <span className="ml-0.5 text-accent animate-[blink_1s_steps(2)_infinite]">▋</span>
  </span>
</p>
```

### 8.3 About

- Two columns from `md:` up (text left, optional image right), single column below.
- Wrap paragraphs in `Reveal`. If you add an image, use `ParallaxImage`.

### 8.4 Skills

- Group skills by category. Each group is a card (`bg-surface`, `border border-line`, `rounded-lg`, `p-5`).
- Grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`.
- Use `Stagger` / `StaggerItem`. Skills inside a card render as small mono chips.

### 8.5 Projects

Build **two** layouts and show the right one per breakpoint using CSS (so no layout flash):

```tsx
<div className="lg:hidden"><ProjectsGrid /></div>
<div className="hidden lg:block"><ProjectsHorizontal /></div>
```

**Mobile and tablet (`ProjectsGrid`)**
- `grid-cols-1 md:grid-cols-2`, cards staggered in with `Stagger`.
- Each card: index number (`01`) in accent mono, title, description, stack chips, and "live" and "repo" links with `lucide-react` icons.

**Desktop (`ProjectsHorizontal`): pinned horizontal scroll**

The section is tall; a sticky inner container stays on screen while the track slides sideways.

```tsx
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { projects } from "@/data/projects";

export function ProjectsHorizontal() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <div ref={section} style={{ height: `calc(100dvh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-dvh items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex gap-8 px-8">
          {projects.map((p, i) => (
            <article key={p.title} className="w-[42vw] max-w-xl shrink-0 rounded-lg border border-line bg-surface p-8">
              <p className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-mono text-2xl">{p.title}</h3>
              <p className="mt-3 text-muted">{p.description}</p>
              {/* stack chips and links */}
            </article>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
```

Notes:
- The section heading (`// projects`) sits above this block in `Projects.tsx`.
- Only render this on `lg:` and up. The pinned effect is unreliable on touch devices.
- Make sure no ancestor has `overflow: hidden` (it breaks `position: sticky`). The body uses `overflow-x: clip` for this reason.

### 8.6 Stats

- `grid-cols-2 md:grid-cols-3` (or 4). Each stat: a big mono number in accent using `CountUp`, a small muted label, and a top 1px border.

### 8.7 Contact

- Short invitation line, the email as a large mailto link, and GitHub and LinkedIn icon links.
- Icon links need `aria-label`s and 44px minimum hit areas.
- No form is required. If one is added later, it needs a backend or a form service. Do not add a fake form.

### 8.8 Footer

- Small muted text, copyright with the current year, "back to top" link.

### Verify
- [ ] Every section reads content from `src/data/`
- [ ] Every section has an `id` that matches a nav link
- [ ] Nav link highlighting follows the scroll position
- [ ] Projects: grid on screens below 1024px, pinned horizontal scroll at 1024px and up
- [ ] Horizontal scroll ends exactly when the last card is fully visible

---

## 9. Responsive specification

Design mobile-first. Test at these widths: **360, 390, 768, 1024, 1280, 1440**.

| Breakpoint | Tailwind prefix | Min width | Expected behavior |
|------------|-----------------|-----------|-------------------|
| Base       | (none)          | 0         | Single column, stacked buttons, hamburger nav, 20px side padding |
| sm         | `sm:`           | 640px     | Buttons side by side, 32px side padding, 2-column skill grid |
| md         | `md:`           | 768px     | Inline nav links, two-column About, 2-column project grid |
| lg         | `lg:`           | 1024px    | Pinned horizontal projects, 4-column skills, larger hero type |
| xl         | `xl:`           | 1280px    | Content stays capped at `max-w-6xl`, so it never stretches |

Rules:
- Content container: `mx-auto w-full max-w-6xl px-5 sm:px-8`.
- Fluid type: prefer Tailwind steps (`text-4xl sm:text-6xl lg:text-7xl`) or `text-[clamp(2.25rem,6vw,4.5rem)]` for the hero name.
- Section spacing scales: `py-20 md:py-28 lg:py-32`.
- Use `grid` with `minmax(0, 1fr)` behavior (Tailwind `grid-cols-*` already does this) and add `min-w-0` to flex children that contain long text.
- Images: `max-w-full h-auto`, explicit `width` and `height` or an `aspect-*` class to prevent layout shift.
- Touch targets: at least 44x44px for buttons, nav links, and icons.
- Hover effects only enhance. Tailwind v4 applies `hover:` only on devices that support hover, but never hide information behind hover.
- Respect notches: add `pb-[env(safe-area-inset-bottom)]` on fixed bottom elements if you add any.
- Code blocks or long strings must scroll inside their own container (`overflow-x-auto`), never stretch the page.

---

## 10. Accessibility checklist

- [ ] One `h1`; headings descend in order
- [ ] "Skip to content" link as the first focusable element (visible on focus)
- [ ] All interactive elements are reachable and operable by keyboard; focus ring is visible
- [ ] Text contrast at least 4.5:1 (muted text `#8a8a94` on `#0b0b0f` passes; do not go darker)
- [ ] Images have meaningful `alt` text; decorative elements use `aria-hidden="true"`
- [ ] Typed text exposes the full string to screen readers (see the hero pattern)
- [ ] `prefers-reduced-motion` is honored (`MotionConfig reducedMotion="user"`, no Lenis, no typing animation, counters show the final value)
- [ ] Mobile menu: `aria-expanded`, `aria-controls`, closes on `Escape`, focus returns to the button
- [ ] `<html lang="en">` is set

---

## 11. Performance checklist

- [ ] Animate only `transform` and `opacity`
- [ ] Images in WebP or AVIF, sized appropriately, `loading="lazy"` below the fold, hero image (if any) not lazy
- [ ] Fonts are self-hosted variable fonts; only import the families used
- [ ] No large dependencies added for small effects (check the build output size)
- [ ] `whileInView` animations use `viewport={{ once: true }}` so they do not re-run
- [ ] Lighthouse (mobile) is 90+ for Performance, Accessibility, Best Practices, and SEO
- [ ] No layout shift when fonts and images load

---

## 12. SEO and meta (`index.html`)

```html
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Your Name | Developer</title> <!-- TODO -->
  <meta name="description" content="Portfolio of Your Name, a full-stack developer." />
  <meta name="theme-color" content="#0b0b0f" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Your Name | Developer" />
  <meta property="og:description" content="Portfolio and projects." />
  <meta property="og:image" content="/og.png" /> <!-- TODO: 1200x630 image -->
  <link rel="icon" href="/favicon.svg" />
</head>
```

Also add `public/robots.txt` and a favicon.

---

## 13. Deploy

Build output is a static site: `npm run build` produces `dist/`.

| Host | Settings |
|------|----------|
| **Vercel** | Import the repo. Framework preset: Vite. Build `npm run build`, output `dist` |
| **Netlify** | Build `npm run build`, publish `dist` |
| **Cloudflare Pages** | Build `npm run build`, output `dist` |
| **GitHub Pages** | Set `base: "/<repo-name>/"` in `vite.config.ts` (not needed for a custom domain or a `username.github.io` repo), then deploy `dist` with a GitHub Action |

Before deploying: run `npm run build && npm run preview` and re-check the responsive and accessibility lists against the production build.

---

## 14. Final QA checklist

**Content**
- [ ] No `TODO` placeholders remain (search the repo for `TODO`)
- [ ] All project, GitHub, LinkedIn, and email links work
- [ ] Resume link (if included) opens the current file

**Responsive**
- [ ] No horizontal scrolling at 360, 390, 768, 1024, 1280, 1440
- [ ] Hero fits the first screen on a phone, including with the mobile browser bar visible
- [ ] Mobile menu works; projects use the grid below 1024px

**Animation**
- [ ] Smooth scrolling, progress bar, reveals, staggers, count-up, typing, and the horizontal projects section all work
- [ ] Nothing animates on first load that the user cannot see yet
- [ ] Animations do not replay every time the user scrolls back up
- [ ] Reduced-motion mode shows all content instantly with no movement

**Quality**
- [ ] `npm run lint` and `npm run build` pass with no warnings
- [ ] Lighthouse 90+ on all four categories (mobile)
- [ ] Keyboard-only navigation works end to end
- [ ] Tested in Chrome, Safari (including iOS), and Firefox

---

## 15. Troubleshooting

| Problem | Likely cause and fix |
|---------|----------------------|
| Tailwind classes do nothing | The Vite plugin is missing from `vite.config.ts`, or `index.css` does not start with `@import "tailwindcss";` or is not imported in `main.tsx` |
| Custom colors like `bg-canvas` are missing | Tokens must be defined inside `@theme` with the `--color-` prefix |
| `position: sticky` does not stick | An ancestor has `overflow: hidden` or `overflow: auto`. Use `overflow: clip` on `body` instead |
| Horizontal section ends too early or too late | `distance` is measured wrongly. Remeasure on resize and after fonts load; make sure the section height is `100dvh + distance` |
| Scroll feels janky or double-smoothed | Only one smooth-scroll source. Do not combine Lenis with CSS `scroll-behavior: smooth` on `html` |
| Lenis does nothing | `lenis/dist/lenis.css` is not imported, or `root` is missing on `ReactLenis` |
| Reveal animation fires immediately | The element is already in view on load. This is expected for the hero. For other elements check the `viewport.margin` value |
| Layout jumps on mobile when the address bar hides | Use `dvh` units instead of `vh` |
| Alias imports (`@/...`) fail | Add `paths` to `tsconfig.app.json` and `resolve.alias` to `vite.config.ts` |

---

## 16. Definition of done

The project is done when:
1. Every phase's **Verify** list and the **Final QA checklist** are fully checked.
2. The repo contains a short `README` section for the owner explaining how to edit content in `src/data/` and how to deploy.
3. A `NOTES.md` file lists any places where you deviated from this guide and why.
4. The production build is deployed, or is ready to deploy with the exact steps documented.

---

## Optional extensions (only after everything above is done)

- Live GitHub contribution graph or latest commits
- A mini terminal widget (`help`, `projects`, `contact`)
- Blog section (MDX)
- Page-section transitions and a scramble-text effect on headings
- A GSAP + ScrollTrigger sequence, if a specific effect cannot be built with Motion

## References

- Tailwind CSS with Vite: https://tailwindcss.com/docs
- Motion for React: https://motion.dev/docs/react
- Motion scroll animations: https://motion.dev/docs/react-scroll-animations
- Lenis: https://github.com/darkroomengineering/lenis
- Vite: https://vite.dev