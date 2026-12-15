import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
        <p className="font-mono">
          © {CURRENT_YEAR} {profile.name}
        </p>
        <a
          href="#hero"
          className="inline-flex min-h-11 items-center gap-1.5 font-mono text-muted transition-colors hover:text-accent"
        >
          back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
