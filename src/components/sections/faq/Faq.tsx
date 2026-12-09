/* eslint-disable @next/next/no-img-element -- foto externa (Unsplash) em site estático */
import { MessageCircle, Plus } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { faq } from "@/data/faq";
import { media } from "@/data/media";
import { revealDelay } from "@/lib/reveal";

/** Perguntas frequentes: tira objeções antes do contato. Acordeão nativo (<details>). */
export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate overflow-hidden bg-background py-section"
    >
      <div aria-hidden="true" className="bg-grid-light absolute inset-0 -z-10" />
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] xl:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div data-reveal="left">
            <Badge>Perguntas frequentes</Badge>
            <h2 id="faq-title" className="text-heading mt-5 font-semibold tracking-tight text-text-primary">
              Ficou com <GradientText>alguma dúvida?</GradientText>
            </h2>
            <p className="text-lead mt-4 text-text-secondary">
              Reunimos as perguntas que mais ouvimos de quem está começando um projeto com a gente.
            </p>
          </div>

          <div
            data-reveal="zoom"
            className="relative mt-8 overflow-hidden rounded-[1.5rem] text-white shadow-[0_30px_60px_-30px_rgb(4_23_13/0.6)]"
          >
            <img
              src={media.faq.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="kenburns absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(120deg,rgb(4_23_13/0.92),rgb(6_61_31/0.75))]"
            />
            <div className="relative p-6 sm:p-7">
              <MessageCircle aria-hidden="true" className="size-8 text-accent" />
              <p className="mt-4 font-display text-xl font-semibold">Não encontrou sua resposta?</p>
              <p className="mt-1.5 text-sm text-white/75">
                Fale direto com a nossa equipe. Respondemos com atenção a cada mensagem.
              </p>
              <ButtonLink href="#contato" size="md" withArrow className="mt-5">
                Falar com a equipe
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {faq.map(({ question, answer }, index) => (
            <details
              key={question}
              name="faq"
              data-reveal
              style={revealDelay(index * 70)}
              className="faq-item group rounded-2xl border border-border bg-surface shadow-card transition-[border-color,box-shadow] duration-300 open:border-primary/30 open:shadow-card-hover"
              open={index === 0}
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-base font-semibold text-text-primary sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary transition-[rotate,background-color,color] duration-200 ease-out group-open:rotate-45 group-open:bg-primary group-open:text-white"
                >
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="faq-body px-5 pb-5 text-[0.9375rem] leading-relaxed text-text-secondary sm:px-6">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
