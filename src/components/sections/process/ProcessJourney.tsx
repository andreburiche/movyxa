"use client";

/* eslint-disable @next/next/no-img-element -- fotos externas (Unsplash) em site estático */
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { media } from "@/data/media";
import { processSteps } from "@/data/process";
import { cn } from "@/lib/cn";

/**
 * "Como trabalhamos" contado pela rolagem: no desktop a seção fica fixa na tela enquanto
 * o visitante rola, e cada etapa assume o palco (texto, foto e barra de progresso).
 * No celular vira uma linha do tempo vertical com as mesmas fotos.
 */
export function ProcessJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const total = processSteps.length;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const value = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
      setProgress(value);
      setActive(Math.min(total - 1, Math.floor(value * total)));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [total]);

  const step = processSteps[active];

  return (
    <section
      ref={sectionRef}
      id="processo"
      aria-labelledby="processo-title"
      className="relative bg-background lg:h-[340vh]"
    >
      <div className="py-section lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center lg:py-0">
        <Container className="w-full">
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 xl:gap-24">
            <div>
              <Badge>Como trabalhamos</Badge>
              <h2
                id="processo-title"
                className="text-heading mt-5 max-w-xl font-semibold tracking-tight text-text-primary"
              >
                Da primeira conversa ao sistema rodando, <GradientText>sem mistério.</GradientText>
              </h2>

              {/* Desktop: etapas controladas pela rolagem */}
              <ol className="mt-10 hidden space-y-1 lg:block" aria-label="Etapas do processo">
                {processSteps.map(({ number, title, description }, index) => {
                  const isActive = index === active;
                  const isDone = index < active;
                  return (
                    <li
                      key={number}
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "relative grid grid-cols-[3.25rem_1fr] gap-x-4 rounded-2xl px-4 py-3 transition-[background-color,box-shadow,opacity] duration-300 ease-out",
                        isActive ? "bg-surface shadow-card" : "opacity-55",
                      )}
                    >
                      <span
                        className={cn(
                          "font-display text-2xl font-semibold tabular-nums transition-colors duration-500",
                          isActive ? "text-primary" : isDone ? "text-text-primary" : "text-text-secondary",
                        )}
                      >
                        {number}
                      </span>
                      <span>
                        <span className="block font-display text-lg font-semibold text-text-primary">
                          {title}
                        </span>
                        <span
                          className={cn(
                            "grid text-sm leading-relaxed text-text-secondary transition-[grid-template-rows,opacity] duration-500",
                            isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                          )}
                        >
                          <span className="overflow-hidden">{description}</span>
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-8 hidden items-center gap-4 lg:flex">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
                  <div
                    className="bg-brand-gradient h-full origin-left rounded-full"
                    style={{ transform: `scaleX(${Math.max(0.02, progress)})` }}
                  />
                </div>
                <span className="font-display text-sm font-semibold text-text-secondary tabular-nums">
                  {step.number} / {String(total).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Desktop: palco com fotos que trocam por etapa */}
            <div className="relative hidden aspect-[4/5] max-h-[78svh] w-full overflow-hidden rounded-[2rem] bg-surface-darker shadow-[0_40px_80px_-40px_rgb(4_23_13/0.6)] lg:block">
              {processSteps.map(({ number, title }, index) => (
                <img
                  key={number}
                  src={media.process[index]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-[opacity,transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    index === active
                      ? "scale-100 opacity-100 blur-none"
                      : index < active
                        ? "scale-110 opacity-0 blur-sm"
                        : "scale-95 opacity-0 blur-sm",
                  )}
                  data-title={title}
                />
              ))}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(4_23_13/0.85)_100%)]"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                <p
                  key={step.number}
                  className="anim-word font-display text-[clamp(3rem,7vw,6rem)] leading-none font-semibold text-lime"
                >
                  {step.number}
                </p>
                <p key={`${step.number}-t`} className="anim-fade-up mt-2 font-display text-3xl font-semibold">
                  {step.title}
                </p>
              </div>
            </div>

            {/* Celular / tablet: linha do tempo */}
            <ol className="relative mt-10 space-y-8 border-l-2 border-primary/20 pl-6 lg:hidden">
              {processSteps.map(({ number, title, description }, index) => (
                <li key={number} data-reveal="right" className="relative">
                  <span
                    aria-hidden="true"
                    className="bg-brand-gradient absolute top-1 -left-[2.0625rem] size-4 rounded-full ring-4 ring-background"
                  />
                  <img
                    src={media.process[index]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full rounded-2xl object-cover"
                  />
                  <p className="mt-4 font-display text-sm font-semibold text-primary">Etapa {number}</p>
                  <p className="font-display text-xl font-semibold text-text-primary">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{description}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 lg:hidden">
              <ButtonLink href="#contato" withArrow className="w-full sm:w-auto">
                Começar meu projeto
              </ButtonLink>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
