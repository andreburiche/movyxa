import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { MODELS_URL, siteModels } from "@/data/models";
import { ModelStage } from "./ModelStage";

/** Os modelos que são páginas deste portal rodam ao vivo no palco; os demais abrem em nova aba. */
const isLocal = (href: string) => !/^https?:/.test(href);
const live = siteModels.filter(({ href }) => isLocal(href));
const linked = siteModels.filter(({ href }) => !isLocal(href));

export function ModelsShowcase() {
  return (
    <section id="modelos" aria-labelledby="modelos-title" className="bg-surface-darker py-section text-text-inverse">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 id="modelos-title" className="text-heading max-w-[16ch] font-semibold tracking-[-0.035em] text-white">
            Veja funcionando antes de contratar.
          </h2>
          <p className="text-lead max-w-md text-text-inverse-muted">
            <span className="lg:hidden">Toque em um segmento e teste o site. </span>
            <span className="hidden lg:inline">Escolha um segmento e use o site aqui mesmo. </span>
            As empresas são fictícias, a tecnologia é real.
          </p>
        </div>

        <ModelStage models={live.map(({ segment, name, feature, href, image }) => ({ segment, name, feature, href, image }))} />

        <div className="mt-12 lg:mt-16">
          <h3 className="font-wide text-title font-semibold text-white">Mais modelos prontos</h3>
          <ul className="mt-4 grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
            {linked.map(({ segment, name, href }) => (
              <li key={href} className="border-t border-white/15">
                <SmartLink href={href} className="group flex min-h-16 items-center justify-between gap-4 py-4">
                  <span>
                    <span className="block font-semibold text-white transition-colors duration-200 group-hover:text-lime">{segment}</span>
                    <span className="block text-sm text-text-inverse-muted">{name}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-lime" />
                </SmartLink>
              </li>
            ))}
          </ul>
          <SmartLink
            href={MODELS_URL}
            className="mt-6 inline-flex min-h-11 items-center font-semibold text-lime underline underline-offset-4"
          >
            Ver todos os modelos
          </SmartLink>
        </div>
      </Container>
    </section>
  );
}
