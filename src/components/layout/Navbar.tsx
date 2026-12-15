import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";
import { NavLinks, type NavItem } from "./NavLinks";

const NAV_ITEMS: readonly NavItem[] = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const { active, compact } = useActiveSection(SECTION_IDS);

  const handleNavigate = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      setMenuOpen(false);

      if (lenis && !reduce) {
        lenis.scrollTo(target, { offset: id === "hero" ? 0 : -80 });
      } else {
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      }
    },
    [lenis, reduce],
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-4 sm:top-4 sm:px-6">
      <a
        href="#main"
        className="sr-only pointer-events-auto focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-medium focus:text-canvas"
      >
        Skip to content
      </a>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: -16 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: compact && !menuOpen && !reduce ? 0.96 : 1,
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto mx-auto w-full max-w-4xl origin-top"
      >
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between rounded-full border border-white/10 bg-surface/45 px-3 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)] ring-1 ring-inset ring-white/10 backdrop-blur-md backdrop-saturate-150 md:px-4 md:py-2 md:backdrop-blur-xl"
        >
          <a
            href="#hero"
            onClick={(e) => handleNavigate(e, "hero")}
            className="inline-flex min-h-10 items-center rounded-full px-2.5 font-mono text-sm font-medium text-accent transition-opacity hover:opacity-80"
          >
            ~/{profile.handle}
          </a>

          <NavLinks
            items={NAV_ITEMS}
            activeId={active}
            onNavigate={handleNavigate}
          />

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={(e) => handleNavigate(e, "contact")}
              className="group hidden min-h-9 items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 font-mono text-xs font-medium text-canvas transition-colors hover:bg-accent/90 md:inline-flex lg:text-sm"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-line bg-canvas/60 text-fg transition-colors hover:border-accent hover:text-accent md:hidden"
            >
              {menuOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav"
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 rounded-2xl border border-white/10 bg-surface/75 p-3 shadow-[0_12px_40px_rgba(0,0,0,0.6)] ring-1 ring-inset ring-white/10 backdrop-blur-md backdrop-saturate-150 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={isActive ? "location" : undefined}
                        onClick={(e) => handleNavigate(e, item.id)}
                        className={cn(
                          "flex min-h-11 items-center justify-between rounded-xl px-3.5 font-mono text-sm transition-colors",
                          isActive
                            ? "bg-accent text-canvas font-medium"
                            : "text-muted hover:bg-canvas/60 hover:text-fg",
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="text-xs" aria-hidden="true">
                            ●
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-2 border-t border-line pt-2">
                <a
                  href="#contact"
                  onClick={(e) => handleNavigate(e, "contact")}
                  className="group flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-accent px-4 font-mono text-sm font-medium text-canvas transition-colors hover:bg-accent/90"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
