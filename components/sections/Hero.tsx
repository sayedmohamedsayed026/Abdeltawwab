import { ArrowUpRight, Download } from "lucide-react";
import type { SiteContent } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { CodeCard } from "@/components/sections/CodeCard";
import { TechRow } from "@/components/sections/TechRow";

type HeroProps = Pick<SiteContent, "profile" | "techRow" | "codeCard">;

export function Hero({ profile, techRow, codeCard }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-48 right-[-12%] h-[560px] w-[560px] rounded-full bg-accent/20 blur-[130px]" />
        <div className="absolute left-[-18%] top-1/3 h-[420px] w-[420px] rounded-full bg-accent-3/10 blur-[130px]" />
      </div>

      <div className="container-page relative grid items-center gap-16 lg:grid-cols-[1.16fr_0.84fr] lg:gap-10">
        <StaggerGroup>
          <StaggerItem>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" aria-hidden />
              {profile.eyebrow}
            </span>
          </StaggerItem>

          <StaggerItem>
            <h1 className="mt-6 text-balance text-[clamp(1.9rem,3vw,2.6rem)] font-extrabold leading-[1.08] tracking-[-0.035em]">
              <span className="block">
                {profile.headline.lead} <span className="text-gradient">{profile.firstName}</span>
              </span>
              <span className="mt-1 block">{profile.headline.line}</span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-6 max-w-[46ch] text-[15.5px] leading-[1.75] text-muted md:text-[16.5px]">{profile.lead}</p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={profile.primaryCta.href} icon={<ArrowUpRight size={16} aria-hidden />}>
                {profile.primaryCta.label}
              </Button>
              {profile.resume.href ? (
                <Button
                  href={profile.resume.href}
                  variant="ghost"
                  external
                  icon={<Download size={16} aria-hidden />}
                >
                  {profile.resume.label}
                </Button>
              ) : null}
            </div>
          </StaggerItem>

          <StaggerItem>
            <TechRow label={techRow.label} items={techRow.items} />
          </StaggerItem>
        </StaggerGroup>

        <div className="relative mx-auto w-full max-w-[380px] lg:max-w-none">
          <div className="relative aspect-square">
            <div aria-hidden className="absolute inset-2 rounded-full bg-accent/25 blur-[70px]" />
            <div
              aria-hidden
              className="absolute inset-[3%] rounded-full bg-[radial-gradient(circle_at_32%_24%,#a78bfa_0%,#7c5cf8_36%,#4c1d95_72%,#2a1065_100%)] shadow-[0_50px_120px_-40px_rgba(124,92,248,0.75)]"
            />
            <div aria-hidden className="absolute inset-[3%] rounded-full ring-1 ring-white/15" />
            {profile.portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.portrait}
                alt={profile.name}
                className="absolute inset-[3%] h-[94%] w-[94%] rounded-full object-cover"
              />
            ) : (
              <div className="absolute inset-[3%] grid place-items-center rounded-full pb-[18%] pr-[10%]">
                <span className="text-[clamp(3.5rem,9vw,5.5rem)] font-extrabold tracking-[-0.05em] text-white/25">
                  {profile.initials}
                </span>
              </div>
            )}
            <div
              aria-hidden
              className="absolute left-0 top-0 h-24 w-24 opacity-40"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.45) 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            />
          </div>

          <CodeCard
            title={codeCard.title}
            rows={codeCard.rows}
            className="relative mx-auto -mt-10 w-[88%] max-w-[320px] sm:absolute sm:-bottom-10 sm:right-[-6%] sm:mx-0 sm:-mt-0 sm:w-[70%] sm:max-w-[292px] lg:-right-8"
          />
        </div>
      </div>
    </section>
  );
}
