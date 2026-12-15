import { useRef, useState } from "react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

type HistoryEntry = {
  id: number;
  command: string;
  lines: string[];
};

const QUICK_COMMANDS = [
  "help",
  "skills",
  "projects",
  "experience",
  "contact",
  "clear",
] as const;

function runCommand(raw: string): string[] {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return [
        "Available commands:",
        "  whoami      - developer summary",
        "  skills      - technical stack overview",
        "  projects    - featured work",
        "  experience  - internship & education",
        "  contact     - email & links",
        "  clear       - clear terminal output",
      ];
    case "whoami":
      return [
        `${profile.name} — ${profile.role}`,
        `${profile.education.degree} (${profile.education.period})`,
        `Currently focused on React, Next.js, FastAPI & PostgreSQL.`,
      ];
    case "skills":
      return skillGroups.map(
        (g) => `${g.category}: ${g.items.slice(0, 5).join(", ")}${g.items.length > 5 ? ", ..." : ""}`,
      );
    case "projects":
      return projects.map(
        (p, i) => `0${i + 1} ${p.title} — ${p.subtitle} [${p.stack.slice(0, 3).join(", ")}]`,
      );
    case "experience":
      return [
        `${profile.experience.role} @ ${profile.experience.company}`,
        `${profile.experience.period} · ${profile.experience.location}`,
        `- ${profile.experience.highlights[0]}`,
      ];
    case "contact":
      return [
        `Email: ${profile.email}`,
        `GitHub: ${profile.links.github}`,
        `LinkedIn: ${profile.links.linkedin}`,
      ];
    default:
      return [`command not found: ${cmd}. Type "help" for available commands.`];
  }
}

export function HeroTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      id: 1,
      command: "cat status.txt",
      lines: [
        `name: ${profile.name}`,
        `role: ${profile.role}`,
        `intern: ${profile.experience.company} (${profile.experience.period})`,
        `tip: click a command below or type "help"`,
      ],
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const lines = runCommand(trimmed);
    setHistory((prev) => [
      ...prev,
      { id: Date.now() + prev.length, command: trimmed, lines },
    ]);
    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);
    setInput("");

    requestAnimationFrame(() => {
      outputRef.current?.scrollTo({
        top: outputRef.current.scrollHeight,
        behavior: "smooth",
      });
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
      if (cmdHistory[next] !== undefined) {
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = historyIdx - 1;
      if (next < 0) {
        setHistoryIdx(-1);
        setInput("");
      } else if (cmdHistory[next] !== undefined) {
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="w-full overflow-hidden rounded-lg border border-line bg-surface shadow-sm"
    >
      <div className="flex items-center justify-between border-b border-line bg-canvas/60 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-accent/70" />
        </div>
        <span className="font-mono text-xs text-muted">
          ~/{profile.handle} — interactive shell
        </span>
      </div>

      <div
        ref={outputRef}
        className="h-60 overflow-y-auto p-4 font-mono text-xs leading-relaxed [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:h-68 sm:text-sm"
      >
        {history.map((entry) => (
          <div key={entry.id} className="mb-3 last:mb-0">
            <p className="text-accent">
              <span className="text-muted">$ </span>
              {entry.command}
            </p>
            {entry.lines.map((line, i) => (
              <p key={i} className="whitespace-pre-wrap text-fg/85">
                {line}
              </p>
            ))}
          </div>
        ))}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            execute(input);
          }}
          className="mt-2 flex items-center gap-2"
        >
          <span className="text-accent" aria-hidden="true">
            $
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (e.g. help)"
            aria-label="Interactive terminal command input"
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-fg placeholder:text-muted/60 focus:outline-none"
          />
        </form>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-line bg-canvas/40 px-3 py-2.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              execute(cmd);
            }}
            className="min-h-8 rounded border border-line bg-surface px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
