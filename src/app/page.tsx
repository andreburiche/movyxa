import { SiteShell } from "@/components/layout/SiteShell";
import { AboutStats } from "@/components/sections/about/AboutStats";
import { Audiences } from "@/components/sections/audiences/Audiences";
import { Faq } from "@/components/sections/faq/Faq";
import { FinalCta } from "@/components/sections/final-cta/FinalCta";
import { Hero } from "@/components/sections/hero/Hero";
import { Partners } from "@/components/sections/partners/Partners";
import { ModelsShowcase } from "@/components/sections/models/ModelsShowcase";
import { Process } from "@/components/sections/process/Process";
import { Projects } from "@/components/sections/projects/Projects";
import { Testimonials } from "@/components/sections/testimonials/Testimonials";

/**
 * Home enxuta, alternando fundos escuro e claro:
 * topo (vídeo + fita de luz + dois caminhos) → parceiros → setor público e empresas → projetos
 * → modelos ao vivo → quem somos → como trabalhamos → dúvidas → contato.
 * Seções antigas (bento de serviços, desafios, diferenciais, faixas, fio lateral) ficam no
 * código e no backup _backup/src-antes-rodada5-2026-12-09.tar.gz, fora da página.
 */
export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <Partners />
      <Audiences />
      <Projects />
      <ModelsShowcase />
      <AboutStats />
      <Process />
      <Testimonials />
      <Faq />
      <FinalCta />
    </SiteShell>
  );
}
