import { SiteShell } from "@/components/layout/SiteShell";
import { ScrollThread } from "@/components/effects/ScrollThread";
import { AboutStats } from "@/components/sections/about/AboutStats";
import { AppsCascade } from "@/components/sections/apps/AppsCascade";
import { Differentials } from "@/components/sections/differentials/Differentials";
import { Faq } from "@/components/sections/faq/Faq";
import { FinalCta } from "@/components/sections/final-cta/FinalCta";
import { Hero } from "@/components/sections/hero/Hero";
import { TechMarquee } from "@/components/sections/marquee/TechMarquee";
import { ModelsShowcase } from "@/components/sections/models/ModelsShowcase";
import { Problems } from "@/components/sections/problems/Problems";
import { ProcessJourney } from "@/components/sections/process/ProcessJourney";
import { Projects } from "@/components/sections/projects/Projects";
import { ServicesBento } from "@/components/sections/services/ServicesBento";
import { Testimonials } from "@/components/sections/testimonials/Testimonials";

/**
 * Jornada da home, alternando seções claras e escuras e ligada pelo "Fio Movyxa",
 * que se desenha na lateral conforme a rolagem e acende um nó em cada seção:
 * impacto (vídeo) → o que fazemos → quem somos → dores → projetos → mais aplicações
 * (vitrine em cascata) → como trabalhamos
 * (etapas presas à rolagem) → modelos prontos (vitrine horizontal) → setores →
 * prova social → dúvidas → diferenciais → manto de partículas ("Gestão que move") → contato.
 */
export default function HomePage() {
  return (
    <SiteShell>
      <div className="relative bg-surface-darker">
        <Hero />
        <TechMarquee />
        <div data-scene="rise" className="relative z-10">
          <ServicesBento />
          <AboutStats />
          <Problems />
        </div>
        <Projects />
        <AppsCascade />
        <div data-scene="rise" className="relative z-10">
          <ProcessJourney />
        </div>
        <ModelsShowcase />
        <Testimonials />
        <div data-scene="rise" className="relative z-10">
          <Faq />
        </div>
        <Differentials />
        <FinalCta />
        <ScrollThread />
      </div>
    </SiteShell>
  );
}
