import Link, { type LinkProps } from "next/link";

import { cn } from "@/lib/utils";

type GlowButtonProps = LinkProps & {
  children: React.ReactNode;
  className?: string;
};

export function GlowButton({ className, children, ...props }: GlowButtonProps) {
  return (
    <Link
      {...props}
      className={cn(
        "group relative inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold tracking-wide text-white transition-transform duration-300 hover:-translate-y-0.5",
        "bg-gradient-to-r from-cyan-500/80 via-blue-500/80 to-violet-500/80 shadow-[0_0_40px_rgba(56,189,248,0.35)]",
        className,
      )}
    >
      <span className="absolute inset-0 rounded-full bg-white/0 transition duration-300 group-hover:bg-white/10" />
      <span className="relative z-10">{children}</span>
    </Link>
  );
}
