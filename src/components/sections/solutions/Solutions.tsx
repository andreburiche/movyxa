import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { solutions } from "@/data/solutions";
import { revealDelay } from "@/lib/reveal";
import { SolutionCard } from "./SolutionCard";

export function Solutions() {
  return (
    <section
      id="solucoes"
      aria-labelledby="solucoes-title"
      className="relative isolate overflow-hidden bg-background py-section"
    >
      <div aria-hidden="true" className="bg-grid-light absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 h-80 w-[min(60rem,100%)] -translate-x-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,rgb(31_181_74/0.12),transparent_70%)]"
      />
      <Container>
        <SectionHeading
          id="solucoes-title"
          eyebrow="Nossas soluções"
          align="split"
          title={
            <>
              O que podemos desenvolver <GradientText>para você?</GradientText>
            </>
          }
          description="Soluções completas, do planejamento à implantação, para empresas, instituições e projetos de impacto."
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 xl:grid-cols-6 xl:gap-5">
          {solutions.map((solution, index) => (
            <li key={solution.title} data-reveal style={revealDelay(index * 70)}>
              <SolutionCard solution={solution} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
