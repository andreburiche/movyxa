/* eslint-disable @next/next/no-img-element -- fotos externas (Unsplash) em site estático */
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { media } from "@/data/media";
import { whatsappLink } from "@/data/site";

const AUDIENCES = [
  {
    id: "setor-publico",
    title: "Para o setor público",
    lead: "Prefeituras, câmaras, secretarias e autarquias.",
    image: media.audiences.public,
    items: [
      { name: "Portal da Transparência", detail: "Receitas, despesas e contratos abertos ao cidadão." },
      { name: "Carta de Serviços", detail: "Cada serviço com prazo, documentos e onde pedir." },
      { name: "Legislação", detail: "Leis e decretos com busca por tema, número e ano." },
      { name: "Ouvidoria e formulários", detail: "Pedidos e protocolos on-line, com acompanhamento." },
      { name: "Portal e intranet", detail: "Notícias, agenda e a comunicação interna do órgão." },
      { name: "Acessibilidade e LGPD", detail: "Conteúdo para todos e dados tratados conforme a lei." },
    ],
    cta: "Falar sobre o meu órgão",
    message: "Olá, MOVYXA! Sou do setor público e quero conversar sobre um projeto.",
  },
  {
    id: "empresas",
    title: "Para empresas",
    lead: "Do pequeno negócio à empresa com várias equipes.",
    image: media.audiences.private,
    items: [
      { name: "Sistemas de gestão", detail: "O seu processo num painel só, do jeito da equipe." },
      { name: "Sites e lojas virtuais", detail: "Páginas rápidas que levam o cliente até a compra." },
      { name: "Agenda e financeiro", detail: "Horários, estoque e caixa no mesmo lugar." },
      { name: "Aplicativos", detail: "Para Android e iPhone, para clientes ou para a equipe." },
      { name: "Automações e integrações", detail: "Sistemas que conversam entre si, com menos digitação." },
      { name: "Inteligência artificial", detail: "Atendimento, resumos e documentos com IA aplicada." },
    ],
    cta: "Falar sobre a minha empresa",
    message: "Olá, MOVYXA! Tenho uma empresa e quero conversar sobre um projeto.",
  },
] as const;

/**
 * Os dois públicos da MOVYXA em dois painéis de foto, de ponta a ponta da tela. O painel apontado
 * ganha espaço; todo o conteúdo já está visível sem passar o mouse.
 */
export function Audiences() {
  return (
    <section id="solucoes" aria-labelledby="solucoes-title" className="bg-surface-darker text-text-inverse">
      <Container className="pt-section pb-12 lg:pb-16">
        <h2 id="solucoes-title" className="text-heading max-w-[22ch] font-semibold tracking-[-0.035em] text-white">
          Tecnologia sob medida para quem atende o cidadão e para quem atende clientes.
        </h2>
      </Container>

      <div className="flex flex-col lg:flex-row">
        {AUDIENCES.map(({ id, title, lead, image, items, cta, message }) => (
          <article
            key={id}
            id={id}
            aria-labelledby={`${id}-title`}
            className="audience-panel relative isolate flex scroll-mt-20 flex-col xl:first:pl-[max(0px,calc((100vw-1400px)/2))] justify-end overflow-hidden border-white/15 not-first:border-t lg:min-h-[52rem] lg:not-first:border-t-0 lg:not-first:border-l"
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="absolute inset-x-0 top-0 -z-20 h-[26rem] w-full object-cover lg:h-[36rem]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 -z-10 h-[26rem] bg-[linear-gradient(180deg,rgb(3_18_11/0.05)_0%,rgb(3_18_11/0.2)_40%,rgb(3_18_11/0.88)_74%,rgb(3_18_11)_100%)] lg:h-[36rem]"
            />

            <div className="px-4 pt-72 pb-12 sm:px-6 lg:px-8 lg:pt-[25rem] lg:pb-14 xl:px-10">
              <h3 id={`${id}-title`} className="font-wide text-[clamp(2rem,1.2rem+2.6vw,3.5rem)] leading-none font-semibold tracking-[-0.035em] text-white">
                {title}
              </h3>
              <p className="text-lead mt-3 text-white/85">{lead}</p>

              <ul className="mt-9 grid max-w-[44rem] gap-x-10 gap-y-6 sm:grid-cols-2">
                {items.map(({ name, detail }) => (
                  <li key={name}>
                    <p className="font-semibold text-white">{name}</p>
                    <p className="mt-1 text-[0.9375rem] leading-snug text-text-inverse-muted">{detail}</p>
                  </li>
                ))}
              </ul>

              <ButtonLink href={whatsappLink(message)} className="mt-10 w-full sm:w-auto">
                {cta}
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
