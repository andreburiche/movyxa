/* eslint-disable @next/next/no-img-element -- foto externa (Unsplash) em site estático */
import { MessageSquareText } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { media } from "@/data/media";
import { problems } from "@/data/problems";
import { ProblemCta } from "./ProblemCta";
import { ProblemItem } from "./ProblemItem";

/**
 * Dores do cliente, no mesmo padrão visual das demais seções claras:
 * conteúdo alinhado ao container, foto real em quadro arredondado com parallax.
 */
export function Problems() {
  return (
    <section
      id="desafios"
      aria-labelledby="problemas-title"
      className="relative isolate overflow-hidden bg-background py-section"
    >
      <div aria-hidden="true" className="bg-grid-light absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-40 -z-10 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(200_240_49/0.22),transparent_65%)]"
      />

      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] xl:gap-20">
        <div className="@container min-w-0">
          <div data-reveal="left">
            <Badge>Você também enfrenta esses desafios?</Badge>
            <h2
              id="problemas-title"
              className="text-heading mt-5 max-w-2xl font-semibold tracking-tight text-text-primary"
            >
              Tecnologia começa com um problema que <GradientText>precisa ser resolvido.</GradientText>
            </h2>
            <p className="text-lead mt-4 max-w-2xl text-text-secondary">
              Entendemos a sua realidade e ajudamos a encontrar a melhor solução, mesmo que você
              ainda não saiba por onde começar.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 @xl:grid-cols-2">
            {problems.map((problem, index) => (
              <ProblemItem key={problem.question} problem={problem} index={index} />
            ))}
          </ul>

          <ProblemCta />
        </div>

        <div data-reveal="right" className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgb(4_23_13/0.55)]">
            <img
              src={media.problems.src}
              alt={media.problems.alt}
              loading="lazy"
              decoding="async"
              className="kenburns h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(4_23_13/0.8)_100%)]"
            />
          </div>
          <div
            data-parallax="-0.06"
            className="glass absolute -bottom-6 left-3 flex max-w-[17rem] items-start gap-3 rounded-2xl bg-surface-darker/80 p-4 text-white shadow-[0_30px_60px_-25px_rgb(4_23_13/0.7)] sm:-left-8"
          >
            <span className="bg-lime inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-surface-darker">
              <MessageSquareText aria-hidden="true" className="size-5" />
            </span>
            <p className="text-sm leading-snug">
              <strong className="block font-display text-base">Conte o desafio</strong>
              Nós desenhamos a solução com você.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
