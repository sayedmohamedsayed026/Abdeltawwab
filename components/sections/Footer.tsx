import type { SiteContent } from "@/content/site";

type FooterProps = Pick<SiteContent, "footer">;

export function Footer({ footer }: FooterProps) {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-2 py-7 text-[12px] text-muted md:flex-row md:items-center md:justify-between">
        <p>{footer.copyright}</p>
        <p className="font-mono text-[11px] tracking-[0.04em]">{footer.note}</p>
      </div>
    </footer>
  );
}
