import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectMotif } from "@/content/site";
import { cx } from "@/components/ui/cx";

const coverGlow = [
  "rgba(139,92,246,0.55)",
  "rgba(99,102,241,0.5)",
  "rgba(59,130,246,0.42)",
  "rgba(168,85,247,0.45)",
  "rgba(236,72,153,0.34)",
];

function Motif({ kind }: { kind: ProjectMotif }) {
  const stroke = { stroke: "rgba(255,255,255,0.55)", strokeWidth: 1.1, fill: "none" } as const;

  switch (kind) {
    case "rings":
      return (
        <g {...stroke}>
          <circle cx="60" cy="60" r="13" />
          <circle cx="60" cy="60" r="25" />
          <circle cx="60" cy="60" r="37" />
          <circle cx="60" cy="60" r="49" strokeDasharray="2 7" />
        </g>
      );
    case "nodes":
      return (
        <g {...stroke}>
          <path d="M60 30 L30 82 M60 30 L90 82 M30 82 L90 82" />
          <circle cx="60" cy="30" r="4.5" />
          <circle cx="30" cy="82" r="4.5" />
          <circle cx="90" cy="82" r="4.5" />
        </g>
      );
    case "layers":
      return (
        <g {...stroke}>
          <path d="M60 26 L92 44 L60 62 L28 44 Z" />
          <path d="M28 58 L60 76 L92 58" opacity="0.7" />
          <path d="M28 72 L60 90 L92 72" opacity="0.45" />
        </g>
      );
    case "compass":
      return (
        <g {...stroke}>
          <circle cx="60" cy="60" r="34" />
          <path d="M60 34 L68 60 L60 86 L52 60 Z" />
        </g>
      );
    case "wave":
      return (
        <g {...stroke}>
          <path d="M20 58 q10 -18 20 0 t20 0 t20 0 t20 0" />
          <path d="M20 74 q10 -12 20 0 t20 0 t20 0 t20 0" opacity="0.5" />
        </g>
      );
  }
}

export function ProjectCard({ project, order }: { project: Project; order: number }) {
  const glow = coverGlow[order % coverGlow.length];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_28px_60px_-32px_rgba(124,92,248,0.75)] motion-reduce:transform-none">
      <div className="relative h-[190px] overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: `radial-gradient(115% 110% at 16% 0%, ${glow} 0%, transparent 58%), linear-gradient(160deg, #0d1430 0%, #070c1a 100%)`,
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-40 transition-opacity duration-300 group-hover:opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <span className="absolute left-4 top-4 font-mono text-[11px] tracking-[0.2em] text-white/55">
          {project.index}
        </span>
        <svg viewBox="0 0 120 120" aria-hidden className="absolute right-5 top-1/2 h-[104px] w-[104px] -translate-y-1/2 opacity-90">
          <Motif kind={project.motif} />
        </svg>
        {project.company ? (
          <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
            {project.company}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[16.5px] font-semibold leading-snug tracking-[-0.01em]">
          {project.href ? (
            <a href={project.href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-2.5 text-[13.5px] leading-[1.7] text-muted">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className={cx("mt-auto flex items-center justify-between pt-5", !project.href && "text-muted")}>
          {project.href ? (
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent-soft">
              View project
              <ArrowUpRight size={14} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
            </span>
          ) : (
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em]">Company project</span>
          )}
        </div>
      </div>
    </article>
  );
}
