import { Cloud, Cpu, Database, Network, Server, Sparkles } from "lucide-react";
import type { SiteContent, StackIcon } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stackIcons: Record<StackIcon, typeof Cpu> = {
  cpu: Cpu,
  sparkles: Sparkles,
  network: Network,
  database: Database,
  server: Server,
  cloud: Cloud,
};

type StackProps = Pick<SiteContent, "stack">;

export function Stack({ stack }: StackProps) {
  return (
    <section id="stack" className="relative py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading eyebrow={stack.eyebrow} title={stack.heading} align="center" />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.groups.map((group, index) => {
            const Icon = stackIcons[group.icon];
            return (
              <Reveal key={group.title} delay={(index % 3) * 0.06}>
                <article className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-accent/35">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent-soft">
                      <Icon size={17} aria-hidden />
                    </span>
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{group.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
