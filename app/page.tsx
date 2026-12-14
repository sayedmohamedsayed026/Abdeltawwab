import { site } from "@/content/site";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Stack } from "@/components/sections/Stack";
import { Work } from "@/components/sections/Work";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <Nav name={site.profile.name} items={site.nav} cta={site.navCta} />
      <main>
        <Hero profile={site.profile} techRow={site.techRow} codeCard={site.codeCard} />
        <About about={site.about} stats={site.stats} />
        <Stack stack={site.stack} />
        <Work work={site.work} />
        <Contact contact={site.contact} />
      </main>
      <Footer footer={site.footer} />
    </>
  );
}
