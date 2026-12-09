import type { CSSProperties } from "react";
import { CheckCircle2 } from "lucide-react";
import { BackgroundVideo } from "@/components/ui/BackgroundVideo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { media } from "@/data/media";
import { HeroCards } from "./HeroCards";
import { HeroGlow } from "./HeroGlow";
import { RotatingWord } from "./RotatingWord";

const WORDS = ["sistemas", "plataformas", "sites", "automações", "integrações", "soluções de IA"] as const;
const TRUST = ["Projetos 100% sob medida", "Atendimento próximo", "Suporte e evolução contínua"];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Hero em tela cheia com vídeo real de fundo e conteúdo alinhado à esquerda.
 * Título com revelação por linhas e palavra rotativa; cards flutuantes à direita (desktop).
 */
export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      data-scene
      className="hero-scene relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-surface-darker text-text-inverse"
    >
      {/* Mídia do topo: ao rolar, o vídeo "encolhe" para um quadro arredondado. */}
      <div aria-hidden="true" className="hero-media absolute inset-0 -z-10 isolate overflow-hidden">
      <BackgroundVideo video={media.heroVideo} className="absolute inset-0 -z-30" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgb(4_23_13/0.97)_0%,rgb(4_23_13/0.86)_38%,rgb(4_23_13/0.5)_72%,rgb(4_23_13/0.35)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(55%_60%_at_82%_30%,rgb(31_181_74/0.38),transparent_70%),radial-gradient(40%_45%_at_0%_100%,rgb(11_93_44/0.32),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-20 h-48 bg-gradient-to-t from-surface-darker to-transparent"
      />
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10 opacity-70" />
      <HeroGlow />
      </div>

      <Container className="hero-copy flex flex-1 items-center pt-28 pb-10 lg:pt-32 lg:pb-14">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] xl:gap-16">
          <div className="min-w-0">
            <p
              data-thread
              className="anim-fade-up glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold text-accent"
              style={delay(0)}
            >
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative size-2 rounded-full bg-accent" />
              </span>
              Sistemas, sites e aplicativos sob medida
            </p>

            <h1
              id="hero-title"
              className="mt-6 text-[clamp(2.4rem,6.4vw,5.5rem)] leading-[1.02] font-semibold tracking-tight text-white"
            >
              <span className="sr-only">
                Criamos sistemas, plataformas, sites, automações e soluções de IA que movem o seu
                negócio.
              </span>
              <span aria-hidden="true" className="block">
                <span className="block overflow-hidden pb-[0.06em]">
                  <span className="anim-rise block" style={delay(120)}>
                    Criamos
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="anim-rise block" style={delay(240)}>
                    <RotatingWord words={WORDS} />
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.06em]">
                  <span className="anim-rise block" style={delay(360)}>
                    que movem o seu negócio.
                  </span>
                </span>
              </span>
            </h1>

            <p
              className="anim-fade-up text-lead mt-6 max-w-xl text-text-inverse-muted"
              style={delay(520)}
            >
              Desenvolvemos software sob medida, sites, portais e automações com inteligência
              artificial para empresas e instituições que querem crescer com eficiência.
            </p>

            <div
              className="anim-fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              style={delay(640)}
            >
              <ButtonLink href="#contato" withArrow className="w-full sm:w-auto">
                Solicitar orçamento
              </ButtonLink>
              <ButtonLink
                href="#solucoes"
                variant="outline-dark"
                withArrow="circle"
                className="w-full sm:w-auto"
              >
                Ver soluções
              </ButtonLink>
            </div>

            <ul
              className="anim-fade-up mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-text-inverse-muted"
              style={delay(780)}
            >
              {TRUST.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 aria-hidden="true" className="size-4 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <HeroCards />
        </div>
      </Container>

      <a
        href="#solucoes"
        className="anim-fade-up mx-auto mb-8 hidden flex-col items-center gap-2 text-sm text-text-inverse-muted transition-colors hover:text-white sm:flex"
        style={delay(1000)}
      >
        <span aria-hidden="true" className="flex h-9 w-[1.375rem] justify-center rounded-full border border-white/30 pt-1.5">
          <span className="size-1.5 animate-[scroll-dot_1.8s_ease-in-out_infinite] rounded-full bg-white" />
        </span>
        Role para explorar
      </a>
    </section>
  );
}
