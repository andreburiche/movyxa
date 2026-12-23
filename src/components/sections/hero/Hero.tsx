import type { CSSProperties } from "react";
import { ArrowDownRight } from "lucide-react";
import { RibbonField } from "@/components/effects/RibbonField";
import { BackgroundVideo } from "@/components/ui/BackgroundVideo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { media } from "@/data/media";
import { whatsappLink } from "@/data/site";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const PATHS = [
  {
    href: "#setor-publico",
    image: media.audiences.public.src,
    label: "Sou do setor público",
    detail: "Prefeituras, câmaras e órgãos",
  },
  {
    href: "#empresas",
    image: media.audiences.private.src,
    label: "Sou empresa",
    detail: "Do pequeno ao grande negócio",
  },
] as const;

/**
 * Topo da home: vídeo real da cidade ao fundo e, por cima, a fita da marca em luz. Os fios chegam
 * soltos, formam o M e saem alinhados: é o que a MOVYXA faz com um processo.
 */
export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-surface-darker text-text-inverse"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 isolate overflow-hidden">
        <BackgroundVideo video={media.heroVideo} className="absolute inset-0 -z-30 opacity-80 saturate-[0.35]" />
        <div className="absolute inset-0 -z-20 bg-[#2f7a50] mix-blend-multiply" />
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgb(3_18_11/0.55)_0%,rgb(3_18_11/0.15)_40%,rgb(3_18_11)_96%)] lg:bg-[linear-gradient(90deg,rgb(3_18_11)_4%,rgb(3_18_11/0.8)_46%,rgb(3_18_11/0.25)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-gradient-to-t from-surface-darker to-transparent" />
        <RibbonField className="absolute inset-0" />
      </div>

      <Container className="flex flex-1 items-end pt-[46svh] pb-10 lg:items-center lg:pt-28 lg:pb-10">
        <div className="lg:max-w-[54%]">
          <h1 id="hero-title" className="display-xl anim-fade-up text-white" style={delay(0)}>
            Sistemas, portais e sites que fazem a gestão andar.
          </h1>
          <p className="anim-fade-up text-lead mt-6 max-w-[34rem] text-white/80 lg:mt-8" style={delay(110)}>
            Tiramos processos do papel e da planilha, da prefeitura ao pequeno negócio, com
            tecnologia sob medida, segura e fácil de usar.
          </p>
          <div className="anim-fade-up mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10" style={delay(220)}>
            <ButtonLink href={whatsappLink("Olá, MOVYXA! Quero um orçamento.")} className="w-full sm:w-auto">
              Solicitar orçamento
            </ButtonLink>
            <ButtonLink href="#modelos" variant="outline-dark" className="w-full sm:w-auto">
              Testar um sistema agora
            </ButtonLink>
          </div>
        </div>
      </Container>

      <ul className="grid border-t border-white/15 sm:grid-cols-2">
        {PATHS.map(({ href, image, label, detail }) => (
          <li key={href} className="xl:first:pl-[max(0px,calc((100vw-1400px)/2))] bg-surface-darker/85 border-white/15 not-first:border-t sm:not-first:border-t-0 sm:not-first:border-l">
            <a
              href={href}
              className="group flex h-full items-center gap-4 px-4 py-4 transition-colors duration-200 hover:bg-surface-dark sm:px-6 lg:gap-6 lg:px-8 lg:py-5 xl:px-10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" decoding="async" className="h-14 w-20 shrink-0 rounded-xl bg-white/10 object-cover lg:h-16 lg:w-28" />
              <span className="min-w-0 flex-1">
                <span className="font-wide block text-lg font-semibold text-white lg:text-xl">{label}</span>
                <span className="block text-sm text-white/75">{detail}</span>
              </span>
              <ArrowDownRight
                aria-hidden="true"
                className="size-6 shrink-0 text-lime transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
