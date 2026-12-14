import type { SiteContent } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { cx } from "@/components/ui/cx";

type WorkProps = Pick<SiteContent, "work">;

export function Work({ work }: WorkProps) {
  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading eyebrow={work.eyebrow} title={work.heading} align="center" />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {work.items.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={(index % 3) * 0.06}
              className={cx(index < 3 ? "lg:col-span-2" : "lg:col-span-3")}
            >
              <ProjectCard project={project} order={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
