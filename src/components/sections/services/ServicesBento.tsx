/* eslint-disable @next/next/no-img-element -- fotos externas (Unsplash) em site estático */
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { media } from "@/data/media";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/cn";
import { revealDelay } from "@/lib/reveal";

/** Desenho do mosaico no desktop (4 colunas): destaque 2×2, depois cards largos e quadrados. */
const LAYOUT = [
  "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "",
  "",
  "lg:col-span-2",
  "sm:col-span-2 lg:col-span-2",
];

export function ServicesBento() {
  return (
    <section
      id="solucoes"
      aria-labelledby="solucoes-title"
      className="relative isolate overflow-hidden bg-background py-section"
    >
      <div aria-hidden="true" className="bg-grid-light absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-0 -z-10 h-96 w-[min(50rem,100%)] bg-[radial-gradient(50%_50%_at_50%_50%,rgb(31_181_74/0.14),transparent_70%)]"
      />
      <Container>
        <SectionHeading
          id="solucoes-title"
          eyebrow="Nossas soluções"
          align="split"
          title={
            <>
              Tecnologia completa para <GradientText>tirar sua ideia do papel.</GradientText>
            </>
          }
          description="Do planejamento à implantação: soluções digitais sob medida para empresas, instituições e projetos de impacto."
        />

        <ul className="mt-12 grid auto-rows-[300px] gap-4 sm:grid-cols-2 lg:auto-rows-[250px] lg:grid-cols-4 xl:gap-5">
          {solutions.map(({ icon: Icon, title, description }, index) => {
            const isFeatured = index === 0;
            return (
              <li
                key={title}
                data-reveal={index % 2 === 0 ? "up" : "zoom"}
                style={revealDelay(index * 90)}
                className={cn("min-h-0", LAYOUT[index])}
              >
                <a
                  href="#contato"
                  data-spotlight
                  className="spotlight group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-[1.5rem] bg-surface-darker p-6 text-white shadow-card transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_rgb(6_61_31/0.6)] xl:p-7"
                >
                  <img
                    src={media.services[index]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_23_13/0.15)_0%,rgb(4_23_13/0.55)_45%,rgb(4_23_13/0.94)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="bg-brand-gradient absolute inset-0 -z-10 opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-45"
                  />

                  <span className="glass absolute top-5 left-5 inline-flex size-12 items-center justify-center rounded-2xl text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-110">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="glass absolute top-5 right-5 inline-flex size-10 items-center justify-center rounded-full text-white opacity-0 transition-[opacity,translate,scale,rotate] duration-300 ease-out group-hover:rotate-45 group-hover:opacity-100 max-lg:opacity-100"
                  >
                    <ArrowUpRight className="size-5 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
                  </span>

                  <h3
                    className={cn(
                      "leading-tight font-semibold transition-transform duration-500 group-hover:-translate-y-1",
                      isFeatured ? "text-2xl sm:text-3xl" : "text-lg xl:text-xl",
                    )}
                  >
                    {title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 max-w-md text-sm leading-relaxed text-white/75",
                      isFeatured && "sm:text-base",
                    )}
                  >
                    {description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent lg:max-h-0 lg:translate-y-2 lg:opacity-0 lg:transition-[opacity,translate,max-height] lg:duration-300 lg:ease-out lg:group-hover:max-h-8 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-8 lg:group-focus-visible:opacity-100">
                    Solicitar orçamento
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div
          data-reveal
          className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[1.5rem] border border-primary/15 bg-surface p-6 shadow-card sm:flex-row sm:items-center sm:p-7"
        >
          <p className="font-display text-lg font-semibold text-text-primary sm:text-xl">
            Não encontrou exatamente o que precisa?{" "}
            <span className="block text-base font-normal text-text-secondary sm:text-lg">
              Desenvolvemos a solução do zero, do jeito do seu processo.
            </span>
          </p>
          <ButtonLink href="#contato" size="md" withArrow className="w-full shrink-0 sm:w-auto">
            Conversar com um especialista
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
