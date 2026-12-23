import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/process";

/**
 * Como trabalhamos: cinco etapas ligadas por uma fita que se preenche com a rolagem. A numeração
 * fica porque a ordem importa. O texto está sempre visível; só a fita se move.
 */
export function Process() {
  return (
    <section id="processo" aria-labelledby="processo-title" className="scroll-mt-12 bg-background py-section">
      <Container>
        <SectionHeading
          id="processo-title"
          align="split"
          title="Da ideia ao resultado, em cinco etapas."
          description="Você acompanha cada entrega. Vale para uma prefeitura ou para uma loja."
        />

        <div data-scene className="mt-12 lg:mt-16">
          <div aria-hidden="true" className="hidden h-4 overflow-hidden rounded-full bg-text-primary/10 lg:block">
            <div className="process-ribbon h-full rounded-full" />
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:mt-8 lg:grid-cols-5 lg:gap-8">
            {processSteps.map(({ number, title, description }) => (
              <li key={number} className="max-lg:grid max-lg:grid-cols-[3.5rem_1fr] max-lg:border-t-4 max-lg:border-leaf max-lg:pt-5">
                <p className="font-wide row-span-2 text-5xl leading-none font-semibold tracking-[-0.05em] text-primary tabular-nums">
                  <span className="sr-only">Etapa </span>
                  {Number(number)}
                </p>
                <h3 className="font-wide text-[1.375rem] leading-tight font-semibold tracking-[-0.03em] lg:mt-4 text-text-primary">{title}</h3>
                <p className="mt-2 max-w-[34ch] leading-relaxed text-text-secondary">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
