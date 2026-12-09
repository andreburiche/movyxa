import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { revealDelay } from "@/lib/reveal";


const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

/**
 * Prova social. Depoimentos marcados como exemplo só aparecem em desenvolvimento;
 * se não houver nenhum depoimento real, a seção não é exibida em produção.
 */
export function Testimonials() {
  const items = testimonials.filter((item) => !item.isExample);
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="depoimentos-title"
      className="bg-hero relative isolate overflow-hidden py-section"
    >
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />
      <Container>
        <SectionHeading
          id="depoimentos-title"
          tone="dark"
          eyebrow="Quem confia na MOVYXA"
          align="split"
          title={
            <>
              Resultados que nossos clientes <GradientText tone="dark">sentem no dia a dia.</GradientText>
            </>
          }
          description="Tecnologia só faz sentido quando melhora a rotina de quem usa. Veja o que dizem sobre trabalhar com a gente."
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map(({ quote, name, role, isExample }, index) => (
            <li key={`${name}-${index}`} data-reveal="blur" style={revealDelay(index * 120)}>
              <figure
                data-spotlight
                className="card-tech-dark spotlight relative flex h-full flex-col p-6 xl:p-7"
              >
                {isExample && (
                  <span className="absolute top-4 right-4 rounded-full border border-dashed border-amber-300/60 px-2.5 py-0.5 text-[0.625rem] font-semibold tracking-wider text-amber-200 uppercase">
                    Exemplo
                  </span>
                )}
                <Quote aria-hidden="true" className="size-9 text-primary" />
                <div className="mt-4 flex gap-1 text-amber-400" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-text-inverse">
                  “{quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span
                    aria-hidden="true"
                    className="bg-lime inline-flex size-11 items-center justify-center rounded-full font-display text-sm font-semibold text-surface-darker"
                  >
                    {initials(name)}
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{name}</span>
                    <span className="block text-sm text-text-inverse-muted">{role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
