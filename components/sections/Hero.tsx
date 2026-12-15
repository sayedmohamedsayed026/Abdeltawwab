import Image from "next/image";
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
              <span className="block">{profile.headline.greeting}</span>
              <span className="mt-1 block">
                {profile.headline.lead} <span className="text-gradient">{profile.firstName}</span>
              </span>
              <span data-statement className="mt-2 block text-[0.8em] leading-[1.35] tracking-[-0.02em]">
                {profile.headline.statement}
              </span>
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
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-x-4 -inset-y-6 rounded-[2.5rem] bg-[radial-gradient(120%_120%_at_30%_15%,rgba(139,92,246,0.5)_0%,rgba(76,29,149,0.32)_45%,transparent_72%)] blur-2xl"
            />

            {profile.portrait && profile.portraitCutout ? (
              <div className="relative mx-auto w-[88%] lg:mr-0 lg:ml-auto">
                <div className="relative aspect-[990/1280]">
                  <Image
                    src={profile.portrait}
                    alt={profile.portraitAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 400px, 86vw"
                    className="object-contain object-bottom opacity-90 [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)] [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
                  />
                </div>
              </div>
            ) : (
              <div className="relative ml-auto w-[86%] overflow-hidden rounded-[1.35rem] border border-white/10 bg-surface shadow-[0_50px_120px_-45px_rgba(124,92,248,0.85)]">
                <div className="relative aspect-[4/5]">
                  {profile.portrait ? (
                    <Image
                      src={profile.portrait}
                      alt={profile.portraitAlt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 390px, 84vw"
                      className="object-cover object-[50%_18%]"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_32%_24%,#a78bfa_0%,#7c5cf8_36%,#4c1d95_72%,#2a1065_100%)]">
                      <span className="text-[clamp(3.5rem,9vw,5.5rem)] font-extrabold tracking-[-0.05em] text-white/25">
                        {profile.initials}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-[#050a17]/55 via-transparent to-transparent"
                  />
                </div>
              </div>
            )}

            <div
              aria-hidden
              className="absolute -left-1 top-4 h-24 w-24 opacity-40"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.45) 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            />
          </div>

          <CodeCard
            title={codeCard.title}
            rows={codeCard.rows}
            className="relative z-10 mx-auto -mt-10 w-full max-w-[300px] sm:mx-0 sm:-mt-12 sm:w-[290px] sm:max-w-[290px]"
          />
        </div>
      </div>
    </section>
  );
}
