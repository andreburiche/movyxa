import { Check, ShieldCheck } from "lucide-react";
import { LaptopMockup } from "@/components/mockups/LaptopMockup";
import { BackgroundVideo } from "@/components/ui/BackgroundVideo";
import { media } from "@/data/media";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { SmartLink } from "@/components/ui/SmartLink";
import { siteConfig } from "@/data/site";
import { revealDelay } from "@/lib/reveal";

const HIGHLIGHTS = ["Mais organização", "Mais eficiência", "Melhores resultados"];

/**
 * Mobile: texto → CTA → visual. Notebook (lg): texto + CTA à esquerda, visual à direita.
 * Desktop (xl): três colunas — texto | visual | CTA.
 */
export function FinalCta() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative isolate overflow-hidden border-t border-white/10 bg-surface-darker py-section text-text-inverse"
    >
      <BackgroundVideo video={media.contactVideo} className="absolute inset-0 -z-20 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(4_23_13/0.9),rgb(4_23_13/0.45)_55%,rgb(4_23_13/0.75))]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_15%_50%,rgb(11_93_44/0.35),transparent_70%),radial-gradient(45%_90%_at_60%_60%,rgb(31_181_74/0.4),transparent_70%),radial-gradient(35%_70%_at_95%_40%,rgb(200_240_49/0.3),transparent_70%)]"
      />
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10" />

      <Container className="grid items-center gap-x-10 gap-y-8 lg:grid-cols-[1.1fr_1fr] xl:grid-cols-[1.4fr_1fr_auto]">
        <div data-reveal className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end xl:self-center">
          <Badge tone="dark">Vamos construir juntos?</Badge>
          <h2 id="contato-title" className="text-heading mt-5 font-semibold tracking-tight text-white">
            Tem uma ideia, necessidade ou processo para{" "}
            <GradientText tone="dark">melhorar?</GradientText>
          </h2>
          <p className="text-lead mt-4 max-w-xl text-text-inverse-muted">
            Você não precisa chegar com a solução pronta. Conte para a MOVYXA o que precisa
            resolver. Nós ajudamos a transformar essa necessidade em tecnologia.
          </p>
        </div>

        <div
          data-reveal
          style={revealDelay(100)}
          className="lg:col-start-1 lg:row-start-2 lg:self-start xl:col-start-3 xl:row-start-1 xl:self-center"
        >
          <ButtonLink
            href={siteConfig.contact.href}
            size="lg"
            withArrow
            className="w-full sm:w-auto"
          >
            {siteConfig.contact.label}
          </ButtonLink>
          <p className="mt-4 text-sm text-text-inverse-muted">
            WhatsApp <span className="font-semibold text-white">{siteConfig.contact.whatsapp}</span>
            <span aria-hidden="true" className="mx-2 text-white/30">|</span>
            <SmartLink href={siteConfig.instagram} className="font-semibold text-white underline underline-offset-2 hover:text-accent">
              Instagram
            </SmartLink>
          </p>
          <p className="mt-3 flex max-w-xs items-start gap-2 text-xs leading-relaxed text-text-inverse-muted">
            <ShieldCheck aria-hidden="true" className="mt-px size-4 shrink-0 text-accent" />
            <span>
              A conversa acontece no WhatsApp da MOVYXA. Este site não coleta dados pessoais.{" "}
              <SmartLink
                href="/privacidade/"
                className="font-semibold text-white underline underline-offset-2 hover:text-accent"
              >
                Saiba mais
              </SmartLink>
            </span>
          </p>
        </div>

        <div
          data-reveal
          style={revealDelay(150)}
          className="relative mx-auto w-full max-w-[520px] min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 xl:row-span-1"
        >
          <LaptopMockup className="ml-auto w-[88%]" />
          <ul className="absolute top-1/2 left-0 flex -translate-y-1/2 flex-col gap-2 rounded-2xl border border-white/15 bg-surface-elevated/80 p-3 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.8)] backdrop-blur-md sm:p-4">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs font-semibold text-white sm:text-sm">
                <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-success text-white">
                  <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
