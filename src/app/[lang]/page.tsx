import { Ciclo } from "@/components/Ciclo";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Stats } from "@/components/Stats";
import { isLocale } from "@/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return null; // the layout already answered 404
  return (
    <main>
      <Hero lang={lang} />
      <Stats lang={lang} />
      <Ciclo lang={lang} />
      <ProjectsSection lang={lang} />
      <Journey lang={lang} />
      <Contact lang={lang} />
    </main>
  );
}
