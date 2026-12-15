import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export function Tag({ children, className }: Props) {
  return (
    <span
      className={cn(
        "inline-block rounded border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
