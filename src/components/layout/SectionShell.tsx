import { cn } from "@/lib/cn";

type Props = {
  id: string;
  label: string;
  title: string;
  className?: string;
  children: React.ReactNode;
};

export function SectionShell({ id, label, title, className, children }: Props) {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-16 lg:py-20",
        className,
      )}
    >
      <p className="mb-3 font-mono text-sm text-muted">// {label}</p>
      <h2 className="mb-8 font-mono text-3xl font-medium sm:text-4xl">{title}</h2>
      {children}
    </section>
  );
}
