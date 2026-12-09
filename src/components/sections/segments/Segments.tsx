import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { segments } from "@/data/segments";
import { revealDelay } from "@/lib/reveal";

export function Segments() {
  return (
    <section aria-labelledby="segmentos-title" className="bg-background pt-12 pb-section lg:pt-16">
      <Container>
        <SectionHeading
          id="segmentos-title"
          eyebrow="Para quem desenvolvemos"
          title={
            <>
              Soluções para diferentes <GradientText>realidades.</GradientText>
            </>
          }
        />

        <ul className="mt-8 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {segments.map(({ icon: Icon, label }, index) => (
            <li key={label} data-reveal style={revealDelay(index * 60)}>
              <div className="card-tech group flex h-full items-center gap-3 rounded-2xl px-4 py-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary-soft text-secondary transition-colors duration-300 group-hover:bg-secondary group-hover:text-white">
                  <Icon aria-hidden="true" className="size-[1.125rem]" />
                </span>
                <span className="text-sm font-semibold text-text-primary">{label}</span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
