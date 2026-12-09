/* eslint-disable @next/next/no-img-element -- fotos externas (Unsplash) em site estático */
import { CheckCircle2, Rocket } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { media } from "@/data/media";
import { processSteps } from "@/data/process";
import { projects } from "@/data/projects";
import { solutions } from "@/data/solutions";
import { revealDelay } from "@/lib/reveal";

/** Números derivados dos próprios dados do site — atualizam sozinhos quando os dados mudam. */
const STATS = [
  { value: solutions.length, suffix: "", label: "frentes de soluções digitais" },
  { value: projects.length, suffix: "", label: "sistemas e portais no portfólio" },
  { value: processSteps.length, suffix: "", label: "etapas claras, da ideia à evolução" },
  { value: 100, suffix: "%", label: "dos projetos feitos sob medida" },
];

const POINTS = [
  "Entendemos o processo antes de propor tecnologia",
  "Você acompanha cada etapa, com transparência",
  "A solução continua evoluindo depois da entrega",
];

export function AboutStats() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="relative isolate overflow-hidden bg-surface py-section"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 -left-40 -z-10 size-[36rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(31_181_74/0.12),transparent_65%)]"
      />
      <Container className="grid items-center gap-14 lg:grid-cols-2 xl:gap-20">
        {/* Colagem de fotos */}
        <div data-reveal="left" className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgb(4_23_13/0.55)] sm:aspect-[5/4] lg:aspect-[4/5]">
            <img
              src={media.about.main.src}
              alt={media.about.main.alt}
              loading="lazy"
              decoding="async"
              className="kenburns h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(4_23_13/0.75)_100%)]"
            />
            <div className="glass absolute right-4 bottom-4 left-4 flex items-center gap-3 rounded-2xl p-4 text-white sm:right-auto sm:max-w-xs">
              <span className="bg-lime inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-surface-darker">
                <Rocket aria-hidden="true" className="size-5" />
              </span>
              <p className="text-sm leading-snug">
                <strong className="block font-display text-base">Da ideia ao resultado</strong>
                Acompanhamento próximo em todas as etapas.
              </p>
            </div>
          </div>

          <div
            data-parallax="-0.08"
            className="absolute -top-8 -right-3 hidden w-[44%] sm:block lg:-right-8"
          >
            <div className="overflow-hidden rounded-[1.5rem] border-[6px] border-surface shadow-[0_30px_60px_-25px_rgb(4_23_13/0.6)]">
              <img
                src={media.about.secondary.src}
                alt={media.about.secondary.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute -bottom-10 -left-10 -z-10 size-40 animate-[spin-slow_30s_linear_infinite] rounded-full border-2 border-dashed border-primary/25"
          />
        </div>

        {/* Texto + números */}
        <div className="min-w-0">
          <div data-reveal="right">
            <Badge>Quem somos</Badge>
            <h2
              id="sobre-title"
              className="text-heading mt-5 font-semibold tracking-tight text-text-primary"
            >
              Uma software house que entende o <GradientText>seu negócio</GradientText> antes de
              escrever código.
            </h2>
            <p className="text-lead mt-5 text-text-secondary">
              A MOVYXA une estratégia, design e desenvolvimento para criar sistemas, plataformas,
              sites e automações que resolvem problemas reais, para empresas, instituições
              públicas e projetos de impacto.
            </p>
            <ul className="mt-6 space-y-3">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-text-primary">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:gap-4">
            {STATS.map(({ value, suffix, label }, index) => (
              <div
                key={label}
                data-reveal="zoom"
                style={revealDelay(index * 90)}
                data-spotlight
                className="card-tech spotlight flex flex-col-reverse p-5"
              >
                <dt className="mt-1 text-sm leading-snug text-text-secondary">{label}</dt>
                <dd className="text-gradient-light font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  <span data-count={value}>{value}</span>
                  {suffix}
                </dd>
              </div>
            ))}
          </dl>

          <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contato" withArrow className="w-full sm:w-auto">
              Quero uma proposta
            </ButtonLink>
            <ButtonLink href="#projetos" variant="outline-light" className="w-full sm:w-auto">
              Ver projetos
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
