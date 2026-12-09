"use client";

/* eslint-disable @next/next/no-img-element -- imagens dos modelos publicados (site estático) */
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { MODELS_URL, siteModels } from "@/data/models";

/**
 * Vitrine de modelos prontos por segmento. No desktop a seção prende na tela e a rolagem
 * vertical move a vitrine na horizontal; no celular é um carrossel com arraste nativo.
 */
export function ModelsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    let ticking = false;

    const update = () => {
      ticking = false;
      if (!desktop.matches) {
        track.style.transform = "";
        return;
      }
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
      const distance = Math.max(0, track.scrollWidth - track.clientWidth);
      track.style.transform = `translate3d(${(-distance * progress).toFixed(1)}px, 0, 0)`;
      section.style.setProperty("--models-progress", progress.toFixed(3));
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
  }, []);

  return (
    <section
      ref={sectionRef}
      id="modelos"
      aria-labelledby="modelos-title"
      className="bg-hero relative isolate text-text-inverse lg:h-[320vh]"
    >
      <div className="overflow-hidden py-section lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:pt-24 lg:pb-8">
        <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Badge tone="dark">Pronto para o seu segmento</Badge>
              <h2 id="modelos-title" className="text-heading mt-5 font-semibold tracking-tight text-white">
                Veja funcionando antes de contratar. <GradientText tone="dark">Teste no celular.</GradientText>
              </h2>
              <p className="text-lead mt-4 text-text-inverse-muted">
                Sites de exemplo com agendamento, cardápio, orçamento e vitrine: o pedido chega pronto
                no WhatsApp da empresa. As empresas são fictícias, a tecnologia é real.
              </p>
            </div>
            <ButtonLink href={MODELS_URL} variant="outline-dark" withArrow="circle" className="w-full shrink-0 sm:w-auto">
              Ver todos os modelos
            </ButtonLink>
          </div>
        </Container>

        <div className="mt-10 lg:mt-14 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]">
          <ul
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:px-6 lg:snap-none lg:overflow-visible lg:px-0 lg:pr-10 lg:will-change-transform"
          >
            {siteModels.map(({ segment, name, feature, href, image, icon: Icon }) => (
              <li key={href} className="w-[78vw] max-w-[26rem] shrink-0 snap-start lg:w-[26rem]">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-spotlight
                  className="spotlight group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[1.75rem] p-6 text-white"
                >
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_23_13/0.05)_30%,rgb(4_23_13/0.92)_100%)]"
                  />
                  <span className="glass absolute top-5 left-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold">
                    <Icon aria-hidden="true" className="size-4 text-lime" />
                    {segment}
                  </span>
                  <p className="font-display text-2xl leading-tight font-semibold">{name}</p>
                  <p className="mt-3 flex items-center justify-between gap-3 text-sm font-semibold text-lime">
                    {feature}
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-lime text-surface-darker transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight aria-hidden="true" className="size-5" />
                    </span>
                  </p>
                  <span className="sr-only"> (abre o modelo em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
