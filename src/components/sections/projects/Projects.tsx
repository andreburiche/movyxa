import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartLink } from "@/components/ui/SmartLink";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { siteConfig, whatsappLink } from "@/data/site";

/** Projetos que abrem de verdade, em destaque; os demais ficam numa lista enxuta logo abaixo. */
const FEATURED = ["psicovita", "lottafit", "portal-camaras"];
const featured = projects.filter(({ slug }) => FEATURED.includes(slug));
const others = projects.filter(({ slug }) => !FEATURED.includes(slug));

export function Projects() {
  return (
    <section id="projetos" aria-labelledby="projetos-title" className="bg-background py-section">
      <Container>
        <SectionHeading
          id="projetos-title"
          align="split"
          title="O que já desenvolvemos."
          description="Alguns você abre agora mesmo. Os de uso interno já foram entregues e têm acesso restrito."
        />

        <ul className="mt-12 lg:mt-16">
          {featured.map(({ slug, name, category, description, href }) => (
            <li key={slug} className="border-t border-text-primary/15 last:border-b">
              <SmartLink
                href={href ?? "#contato"}
                className="group grid items-center gap-x-10 gap-y-3 py-7 transition-[padding] duration-300 ease-[var(--ease-out)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto] lg:py-9 lg:hover:pl-5"
              >
                <span className="font-wide text-[clamp(1.75rem,1rem+3vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-text-primary transition-colors duration-200 group-hover:text-primary">
                  {name}
                </span>
                <span className="text-text-secondary">
                  <span className="block font-semibold text-text-primary">{category}</span>
                  <span className="mt-1 block max-w-[46ch] leading-relaxed">{description}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="hidden size-16 items-center justify-center rounded-full bg-surface-darker text-lime transition-[background-color,color] duration-200 group-hover:bg-lime group-hover:text-surface-darker lg:inline-flex"
                >
                  <ArrowUpRight className="size-7" />
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>

        <ul className="mt-14 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {others.map(({ slug, name, description, href }) => (
            <li key={slug}>
              <SmartLink href={href ?? whatsappLink(`Olá, MOVYXA! Quero algo como ${name}.`)} className="group block">
                <span className="font-wide block text-xl font-semibold tracking-[-0.02em] text-text-primary decoration-primary decoration-2 group-hover:underline">
                  {name}
                </span>
                <span className="mt-1.5 block max-w-[44ch] leading-relaxed text-text-secondary">{description}</span>
                <span className="mt-2.5 flex items-center gap-2 text-sm font-semibold text-primary">
                  {href ? (
                    <>
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                      Ver demonstração
                    </>
                  ) : (
                    <>
                      <LockKeyhole aria-hidden="true" className="size-4" />
                      Entregue, com acesso restrito
                    </>
                  )}
                </span>
                {!href && <span className="sr-only"> Pedir algo parecido no WhatsApp</span>}
              </SmartLink>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-8 rounded-[2rem] bg-surface-darker p-7 text-text-inverse sm:p-10 lg:mt-24 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="min-w-0">
            <h3 className="font-wide text-title font-semibold text-white">Produtos criados pela MOVYXA</h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
              {products.map(({ name, href }) => (
                <li key={name}>
                  <SmartLink
                    href={href}
                    className="inline-flex min-h-11 items-center text-text-inverse-muted underline decoration-white/25 transition-colors duration-200 hover:text-lime hover:decoration-lime"
                  >
                    {name}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href={siteConfig.instagram} variant="outline-dark" className="w-full shrink-0 sm:w-auto">
            Ver no Instagram
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
