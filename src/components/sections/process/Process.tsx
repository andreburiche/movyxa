import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/process";
import { revealDelay } from "@/lib/reveal";

export function Process() {
  return (
    <section aria-labelledby="processo-title" className="bg-background pt-section">
      <Container>
        <SectionHeading
          id="processo-title"
          eyebrow="Como trabalhamos"
          align="split"
          title={
            <>
              Da ideia ao <GradientText>resultado.</GradientText>
            </>
          }
          description="Você acompanha cada etapa do projeto, com transparência e foco em resultado."
        />

        <div className="relative isolate mt-10 lg:mt-12">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[2.375rem] -z-10 hidden h-0.5 bg-[linear-gradient(90deg,transparent,#0b5d2c_12%,#16a34a_50%,#9ad21c_88%,transparent)] opacity-60 lg:block"
          />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {processSteps.map(({ number, icon: Icon, title, description }, index) => (
              <li key={number} data-reveal style={revealDelay(index * 110)}>
                <div className="card-tech group flex h-full gap-4 p-4 lg:flex-col lg:gap-3 xl:flex-row xl:gap-4">
                  <span className="bg-lime inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-surface-darker shadow-glow transition-transform duration-300 group-hover:scale-105">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-primary">
                      <span className="sr-only">Etapa </span>
                      {number}
                    </p>
                    <h3 className="text-base font-semibold text-text-primary">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      {description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
