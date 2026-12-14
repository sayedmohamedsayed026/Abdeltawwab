import type { ReactNode } from "react";
import { cx } from "@/components/ui/cx";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  icon?: ReactNode;
  className?: string;
  external?: boolean;
};

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft motion-reduce:transform-none";

const variants = {
  primary:
    "bg-gradient-to-r from-accent to-accent-3 text-white shadow-[0_14px_34px_-16px_rgba(124,92,248,0.95)] hover:shadow-[0_18px_40px_-16px_rgba(124,92,248,1)]",
  ghost: "border border-line bg-white/[0.02] text-ink hover:border-accent/45 hover:bg-white/[0.05]",
};

export function Button({ href, children, variant = "primary", icon, className, external }: ButtonProps) {
  const externalProps = external ? { target: "_blank", rel: "noreferrer" } : {};

  return (
    <a href={href} className={cx(base, variants[variant], className)} {...externalProps}>
      {children}
      {icon}
    </a>
  );
}
