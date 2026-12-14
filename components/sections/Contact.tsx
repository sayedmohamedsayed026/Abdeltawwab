import { ArrowUpRight, Mail } from "lucide-react";
import type { SiteContent, SocialIcon } from "@/content/site";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function SocialGlyph({ icon }: { icon: SocialIcon }) {
  if (icon === "mail") return <Mail size={15} aria-hidden />;
  return <BrandIcon name={icon} size={15} />;
}

type ContactProps = Pick<SiteContent, "contact">;

export function Contact({ contact }: ContactProps) {
  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="container-page">
        <div className="grid gap-12 border-t border-line pt-16 lg:grid-cols-[1.05fr_0.95fr_0.8fr] lg:gap-10">
          <Reveal>
            <SectionHeading eyebrow={contact.eyebrow} title={contact.heading} />
            <p className="mt-5 max-w-[42ch] text-[15px] leading-[1.75] text-muted">{contact.body}</p>
            <div className="mt-8">
              <Button href={contact.cta.href} icon={<ArrowUpRight size={16} aria-hidden />}>
                {contact.cta.label}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                {contact.currently.title}
              </p>
              <ul className="mt-5 space-y-4">
                {contact.currently.rows.map((row) => (
                  <li key={row.label} className="border-b border-line/60 pb-4 last:border-0 last:pb-0">
                    <p className="text-[13.5px] font-medium leading-snug">{row.label}</p>
                    <p className="mt-1 text-[12.5px] text-muted">{row.detail}</p>
                    {row.period ? (
                      <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted/80">
                        {row.period}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">{contact.follow.title}</p>
            <ul className="mt-5 space-y-3">
              {contact.follow.links.map((link) => {
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.icon === "mail" ? undefined : "_blank"}
                      rel={link.icon === "mail" ? undefined : "noreferrer"}
                      className="group flex items-center gap-3 rounded-xl border border-transparent px-1 py-1.5 transition-colors duration-200 hover:border-line hover:bg-white/[0.03]"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.03] text-muted transition-colors duration-200 group-hover:border-accent/40 group-hover:text-accent-soft">
                        <SocialGlyph icon={link.icon} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12.5px] font-medium">{link.label}</span>
                        <span className="block truncate font-mono text-[10.5px] text-muted">{link.value}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
