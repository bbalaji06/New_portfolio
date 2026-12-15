import { cn } from "@/lib/cn";

type Props = {
  className?: string;
  children: React.ReactNode;
};

export function Card({ className, children }: Props) {
  return (
    <div
      className={cn(
        "rounded-lg border border-line bg-surface p-5 sm:p-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
