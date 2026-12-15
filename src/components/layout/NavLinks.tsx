import { motion } from "motion/react";
import { cn } from "@/lib/cn";

export type NavItem = {
  id: string;
  label: string;
};

type Props = {
  items: readonly NavItem[];
  activeId: string;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, id: string) => void;
};

export function NavLinks({ items, activeId, onNavigate }: Props) {
  return (
    <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
      {items.map((item) => {
        const isActive = activeId === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => onNavigate(e, item.id)}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "relative inline-flex min-h-9 items-center rounded-full px-3 py-1.5 font-mono text-xs transition-colors lg:px-3.5 lg:text-sm",
                isActive ? "text-canvas" : "text-muted hover:text-fg",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full bg-accent"
                />
              )}
              <span>{item.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
