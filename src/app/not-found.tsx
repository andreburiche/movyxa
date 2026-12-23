import type { Metadata } from "next";
import { RibbonField } from "@/components/effects/RibbonField";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <SiteShell>
      <section className="bg-hero relative isolate flex min-h-[80svh] items-center overflow-hidden pt-32 pb-20 text-text-inverse">
        <RibbonField variant="stream" className="absolute inset-0 -z-10 opacity-70" />
        <Container>
          <h1 className="display-xl max-w-[14ch] text-white">Esta página não existe.</h1>
          <p className="text-lead mt-6 max-w-md text-white/80">
            O endereço pode ter mudado. Volte ao início ou fale com a gente.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/">Voltar ao início</ButtonLink>
            <ButtonLink href={siteConfig.contact.href} variant="outline-dark">
              {siteConfig.contact.label}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
