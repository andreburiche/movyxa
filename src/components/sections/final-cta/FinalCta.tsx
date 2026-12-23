import { SocialIcon } from "@/components/brand/SocialIcon";
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { siteConfig, whatsappLink } from "@/data/site";

/** Fechamento: a cor da marca ocupa a tela inteira, uma frase e um botão. */
export function FinalCta() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="bg-lime py-section text-surface-darker [--focus-ring:#03120b]">
      <Container>
        <h2 id="contato-title" className="display-xl max-w-[15ch]">
          Conte o que precisa resolver. A gente mostra o caminho.
        </h2>
        <div className="mt-10 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
          <p className="text-lead max-w-md font-medium">
            Primeira conversa sem compromisso, direto com quem desenvolve. Para prefeituras, órgãos
            públicos e empresas.
          </p>
          <div className="flex flex-col gap-3 sm:items-start lg:items-end">
            <SmartLink
              href={whatsappLink("Olá, MOVYXA! Quero conversar sobre um projeto.")}
              className="font-wide inline-flex min-h-18 items-center justify-center gap-4 rounded-full bg-surface-darker px-8 text-lg font-semibold text-white transition-[background-color,scale] duration-150 ease-[var(--ease-out)] hover:bg-secondary active:scale-[0.97] sm:px-10 sm:text-2xl"
            >
              <SocialIcon network="whatsapp" className="size-6 shrink-0 text-lime sm:size-7" />
              {siteConfig.contact.whatsapp}
            </SmartLink>
            <p className="text-sm font-medium">
              Este site não coleta dados pessoais.{" "}
              <SmartLink href="/privacidade/" className="underline">
                Saiba mais
              </SmartLink>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
