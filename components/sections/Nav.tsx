"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Cta, NavItem } from "@/content/site";
import { cx } from "@/components/ui/cx";

type NavProps = { name: string; items: NavItem[]; cta: Cta };

export function Nav({ name, items, cta }: NavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled ? "border-line/80 bg-bg/80 backdrop-blur-xl" : "border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-3 sm:gap-6">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-accent/30 bg-accent/10 font-mono text-[12px] text-accent-soft">
            {"</>"}
          </span>
          <span className="whitespace-nowrap text-[14px] font-semibold tracking-[-0.01em] max-[399px]:text-[13px] sm:text-[15px]">{name}</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Sections">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] text-muted transition-colors duration-200 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={cta.href}
          className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-accent to-accent-3 px-3.5 py-2 text-[13px] font-semibold text-white shadow-[0_10px_26px_-14px_rgba(124,92,248,0.95)] transition duration-200 hover:brightness-110 max-[399px]:px-3 min-[360px]:inline-flex"
        >
          {cta.label}
          <ArrowUpRight size={14} aria-hidden />
        </a>
      </div>
    </header>
  );
}
