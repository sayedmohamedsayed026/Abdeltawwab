"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cx } from "@/components/ui/cx";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, align = "left", className }: SectionHeadingProps) {
  const reduce = useReducedMotion();
  const centered = align === "center";

  return (
    <div className={cx(centered && "text-center", className)}>
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-soft">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-[clamp(1.85rem,3.1vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em]">
        {title}
      </h2>
      <motion.span
        aria-hidden
        data-reveal
        className={cx(
          "mt-5 block h-[3px] w-12 rounded-full bg-gradient-to-r from-accent to-accent-3",
          centered ? "mx-auto origin-center" : "origin-left",
        )}
        initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
