import { Bento } from "@/components/Bento";
import { Ciclo } from "@/components/Ciclo";
import { Contact } from "@/components/Contact";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Bento />
        <Ciclo />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
