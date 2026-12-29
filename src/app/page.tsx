import { Hero } from "@/components/sections/Hero";
import { ImpactStrip } from "@/components/sections/ImpactStrip";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { EngineeringLinks } from "@/components/sections/EngineeringLinks";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <ImpactStrip />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <EngineeringLinks />
      <Contact />
    </main>
  );
}
