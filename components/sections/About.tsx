import { Briefcase, FolderGit2, GraduationCap, Mail, MapPin } from "lucide-react";
import type { SiteContent, StatIcon } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const statIcons: Record<StatIcon, typeof Briefcase> = {
  briefcase: Briefcase,
  folder: FolderGit2,
  graduation: GraduationCap,
  pin: MapPin,
};

type AboutProps = Pick<SiteContent, "about" | "stats">;

export function About({ about, stats }: AboutProps) {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <Reveal>
          <SectionHeading eyebrow={about.eyebrow} title={about.heading} />
          {about.body.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.8] text-muted">
              {paragraph}
            </p>
          ))}
          <div className="mt-8">
            <Button href={about.cta.href} variant="ghost" icon={<Mail size={15} aria-hidden />}>
              {about.cta.label}
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => {
            const Icon = statIcons[stat.icon];
            return (
              <Reveal key={stat.label} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-surface p-5 transition-colors duration-200 hover:border-accent/35">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent-soft">
                    <Icon size={17} aria-hidden />
                  </span>
                  <p className="mt-4 text-[clamp(1.5rem,2.4vw,1.85rem)] font-bold tracking-[-0.02em]">{stat.value}</p>
                  <p className="mt-1 text-[13px] leading-snug text-muted">{stat.label}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
