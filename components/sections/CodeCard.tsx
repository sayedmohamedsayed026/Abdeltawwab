import { cx } from "@/components/ui/cx";

type CodeCardProps = {
  title: string;
  rows: { key: string; value: string }[];
  className?: string;
};

/** The floating "</> profile.ts" window from the hero. */
export function CodeCard({ title, rows, className }: CodeCardProps) {
  return (
    <div
      className={cx(
        "overflow-hidden rounded-xl border border-line bg-[#070d1c]/92 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)] backdrop-blur",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-line/70 px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
        </span>
        <span className="ml-auto font-mono text-[10.5px] tracking-[0.12em] text-muted">{title}</span>
      </div>

      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[11.5px] leading-[1.85] text-[#c9d3ea] max-[359px]:text-[10.5px]">
        <code>
          <span className="text-[#7c8ba8]">const</span> <span className="text-[#c4b5fd]">engineer</span>{" "}
          <span className="text-[#7c8ba8]">=</span> {"{"}
          {"\n"}
          {rows.map((row) => (
            <span key={row.key}>
              {"  "}
              <span className="text-[#8ea2c6]">{row.key}</span>
              <span className="text-[#7c8ba8]">: </span>
              <span className="text-[#a5e0b8]">{row.value}</span>
              <span className="text-[#7c8ba8]">,</span>
              {"\n"}
            </span>
          ))}
          {"}"}
          <span className="text-[#7c8ba8]">;</span>
        </code>
      </pre>
    </div>
  );
}
