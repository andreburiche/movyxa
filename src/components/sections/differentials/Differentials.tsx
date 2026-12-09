import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentials } from "@/data/differentials";
import { revealDelay } from "@/lib/reveal";

export function Differentials() {
  return (
    <section
      id="empresa"
      aria-labelledby="empresa-title"
      className="bg-hero relative isolate overflow-hidden py-section"
    >
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />
      <Container className="grid gap-10 xl:grid-cols-[minmax(0,26rem)_1fr] xl:items-center xl:gap-12">
        <SectionHeading
          id="empresa-title"
          tone="dark"
          eyebrow="Nossos diferenciais"
          title={
            <>
              Mais que desenvolvimento. Parceria para o{" "}
              <GradientText tone="dark">seu projeto.</GradientText>
            </>
          }
          description="Unimos tecnologia, experiência e desenvolvimento próximo para entregar soluções que realmente fazem sentido."
        />

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 xl:grid-cols-6">
          {differentials.map(({ icon: Icon, title, description }, index) => (
            <li
              key={title}
              data-reveal
              style={revealDelay(index * 80)}
              className={cn(
                index === differentials.length - 1 && "sm:col-span-2 lg:col-span-1",
                index < 3 ? "xl:col-span-2" : "xl:col-span-3",
              )}
            >
              <div className="card-tech-dark group h-full p-5">
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent transition-[border-color,box-shadow] duration-300 group-hover:border-accent/40 group-hover:shadow-[0_0_24px_-4px_rgb(200_240_49/0.6)]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-inverse-muted">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
