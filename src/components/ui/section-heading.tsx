import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/90">{eyebrow}</p>
      <h2 className="text-balance bg-gradient-to-r from-white via-cyan-100 to-indigo-200 bg-clip-text text-3xl font-semibold leading-tight text-transparent md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base text-slate-300 md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
