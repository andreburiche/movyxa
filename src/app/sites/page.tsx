/* eslint-disable @next/next/no-img-element -- fotos externas em site estático */
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { SocialIcon } from "@/components/brand/SocialIcon";
import { FloatingCta } from "@/components/effects/FloatingCta";
import { Footer } from "@/components/layout/Footer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { smallBusinessModels } from "@/data/models";
import { siteConfig, whatsappLink } from "@/data/site";

const title = "Sites para pequenos negócios";
const description =
  "Escolha um modelo pronto para o seu negócio e veja funcionando: agendamento, cardápio, orçamento e reserva, com o pedido chegando no seu WhatsApp.";
const image = { url: "/og/sites.jpg", width: 1200, height: 630, alt: "Sites prontos para o seu negócio, da MOVYXA" };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sites/" },
  openGraph: { type: "website", locale: "pt_BR", siteName: siteConfig.name, url: "/sites/", title: `${title} | MOVYXA`, description, images: [image] },
  twitter: { card: "summary_large_image", title: `${title} | MOVYXA`, description, images: [image.url] },
};

const contactHref = whatsappLink("Olá, MOVYXA! Vi os modelos de sites e quero um para o meu negócio.");
const [cover] = smallBusinessModels;

/**
 * Página para enviar a donos de pequenos negócios: só os modelos e o WhatsApp. Sem o menu da home
 * de propósito, para ninguém cair no conteúdo de prefeituras e câmaras.
 */
export default function SitesPage() {
  return (
    <>
      <a
        href="#modelos"
        className="focus-ring-dark fixed top-3 left-3 z-[80] -translate-y-24 rounded-full bg-white px-5 py-3 text-sm font-semibold text-text-primary focus-visible:translate-y-0"
      >
        Ir para os modelos
      </a>

      <main className="bg-surface-darker text-text-inverse">
        <section aria-labelledby="sites-title" className="relative isolate flex min-h-[86svh] flex-col overflow-hidden">
          <img src={cover.image} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(3_18_11/0.7)_0%,rgb(3_18_11/0.45)_30%,rgb(3_18_11/0.94)_82%,rgb(3_18_11)_100%)] lg:bg-[linear-gradient(90deg,rgb(3_18_11/0.92)_5%,rgb(3_18_11/0.5)_48%,rgb(3_18_11/0)_85%)]"
          />
          <Container className="flex h-18 items-center justify-between gap-3 lg:h-20">
            <SmartLink href="/" aria-label="MOVYXA, página inicial" className="shrink-0">
              <Logo />
            </SmartLink>
          </Container>
          <Container className="flex flex-1 items-end pt-24 pb-12 lg:items-center lg:py-16">
            <div className="lg:max-w-[60%]">
              <h1 id="sites-title" className="display-xl text-white">
                O site do seu negócio, com pedidos no WhatsApp.
              </h1>
              <p className="text-lead mt-6 max-w-[34rem] text-white/85">
                Agendamento, cardápio, orçamento ou reserva. Escolha um modelo parecido com o seu
                negócio, teste e chame a gente.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10">
                <ButtonLink href={contactHref} className="w-full sm:w-auto">
                  <SocialIcon network="whatsapp" className="size-5" />
                  Quero um site
                </ButtonLink>
                <ButtonLink href="#modelos" variant="outline-dark" className="w-full sm:w-auto">
                  Ver os modelos
                </ButtonLink>
              </div>
            </div>
          </Container>
        </section>

        <section id="modelos" aria-labelledby="modelos-title" className="scroll-mt-4 pt-14 pb-section lg:pt-24">
          <Container>
            <h2 id="modelos-title" className="text-heading max-w-[18ch] font-semibold tracking-[-0.035em] text-white">
              Qual destes é o seu negócio?
            </h2>
            <p className="text-lead mt-4 max-w-lg text-text-inverse-muted">
              Toque na foto para abrir o site. As empresas são fictícias, e tudo muda para a sua
              marca.
            </p>

            <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-y-14">
              {smallBusinessModels.map(({ segment, name, feature, href, image: photo }, index) => (
                <li key={href} className="flex flex-col">
                  <SmartLink href={href} className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-surface-dark">
                      <img
                        src={photo}
                        alt=""
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                        className="size-full object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-4 bottom-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-surface-darker/90 px-5 text-sm font-semibold text-white">
                        Abrir o site
                        <ArrowUpRight aria-hidden="true" className="size-4 text-lime" />
                      </span>
                    </span>
                    <span className="font-wide mt-5 block text-2xl leading-tight font-semibold tracking-[-0.03em] text-white">
                      {segment}
                    </span>
                    <span className="mt-1.5 block text-text-inverse-muted">
                      {feature}. Exemplo: {name}
                    </span>
                  </SmartLink>
                  <SmartLink
                    href={whatsappLink(`Olá, MOVYXA! Vi o modelo ${name} (${segment}) e quero um site assim.`)}
                    className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-lime underline-offset-4 hover:underline"
                  >
                    <SocialIcon network="whatsapp" className="size-4" />
                    Quero um assim
                    <span className="sr-only"> para {segment}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section aria-labelledby="contato-title" className="bg-lime py-section text-surface-darker [--focus-ring:#03120b]">
          <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="contato-title" className="text-heading max-w-[18ch] font-semibold tracking-[-0.035em]">
                Seu negócio não está aqui? A gente faz.
              </h2>
              <p className="text-lead mt-4 max-w-md font-medium">
                Conte o que você vende e como atende. A primeira conversa é sem compromisso.
              </p>
            </div>
            <SmartLink
              href={contactHref}
              className="font-wide inline-flex min-h-18 shrink-0 items-center justify-center gap-4 rounded-full bg-surface-darker px-8 text-lg font-semibold text-white transition-[background-color,scale] duration-150 ease-[var(--ease-out)] hover:bg-secondary active:scale-[0.97] sm:px-10 sm:text-2xl"
            >
              <SocialIcon network="whatsapp" className="size-6 shrink-0 text-lime sm:size-7" />
              {siteConfig.contact.whatsapp}
            </SmartLink>
          </Container>
        </section>
      </main>
      <Footer />
      <FloatingCta href={contactHref} />
    </>
  );
}
