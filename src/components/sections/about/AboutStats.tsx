/* eslint-disable @next/next/no-img-element -- foto externa (Unsplash) em site estático */
import { Container } from "@/components/ui/Container";
import { media } from "@/data/media";

const POINTS = [
  { title: "Entendemos antes", detail: "O processo vem antes da tecnologia." },
  { title: "Você acompanha", detail: "Cada etapa é mostrada com transparência." },
  { title: "Seguimos juntos", detail: "A solução continua evoluindo depois da entrega." },
];

/** Quem somos: uma foto real de ponta a ponta e uma frase. Emenda direto no processo. */
export function AboutStats() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="bg-background pt-section">
      <Container>
        <h2 id="sobre-title" className="text-heading max-w-[24ch] font-semibold tracking-[-0.035em] text-text-primary">
          Uma software house que entende o seu negócio antes de escrever código.
        </h2>
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-14">
          <img
            src={media.about.main.src}
            alt={media.about.main.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-[2rem] bg-secondary-soft object-cover lg:aspect-[16/10]"
          />
          <div className="flex flex-col justify-between gap-8">
            <p className="text-lead text-text-secondary">
              A MOVYXA une estratégia, design e desenvolvimento para criar sistemas, plataformas,
              sites e automações que resolvem problemas reais.
            </p>
            <dl className="space-y-6">
              {POINTS.map(({ title, detail }) => (
                <div key={title}>
                  <dt className="font-wide text-xl font-semibold text-text-primary">{title}</dt>
                  <dd className="mt-1 text-text-secondary">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
