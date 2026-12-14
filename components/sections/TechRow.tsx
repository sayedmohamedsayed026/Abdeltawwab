import type { TechItem } from "@/content/site";

type TechRowProps = { label: string; items: TechItem[] };

export function TechRow({ label, items }: TechRowProps) {
  return (
    <div className="mt-12">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted">{label}</p>
      <ul className="mt-4 flex flex-wrap items-center gap-2.5">
        {items.map((item) => (
          <li
            key={item.name}
            className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white/[0.03] transition-colors duration-200 hover:border-accent/40 hover:bg-white/[0.06]"
            title={item.name}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt={item.name} width={22} height={22} className="h-[22px] w-[22px]" />
          </li>
        ))}
      </ul>
    </div>
  );
}
