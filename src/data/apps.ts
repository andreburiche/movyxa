/**
 * Mais aplicações que a MOVYXA desenvolve (vitrine em cascata).
 * Fotos: Unsplash (https://unsplash.com/license).
 */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`;

export interface AppShowcase {
  title: string;
  detail: string;
  image: string;
  alt: string;
}

export const apps: AppShowcase[] = [
  {
    title: "Sistemas de segurança",
    detail: "RAS, ocorrências, efetivo e relatórios para forças de segurança e empresas.",
    image: unsplash("1708807472445-d33589e6b090"),
    alt: "Operador acompanhando vários monitores em uma central.",
  },
  {
    title: "Controle de escalas",
    detail: "Plantões, folgas, trocas de turno e avisos automáticos para a equipe.",
    image: unsplash("1633526543814-9718c8922b7a"),
    alt: "Calendário com marcações de agenda.",
  },
  {
    title: "Monitoramento",
    detail: "Rondas, alertas e registros centralizados em tempo real.",
    image: unsplash("1618482914248-29272d021005"),
    alt: "Poste com várias câmeras de vigilância.",
  },
  {
    title: "Aplicativos",
    detail: "Apps para Android e iPhone integrados ao seu sistema.",
    image: unsplash("1551721434-8b94ddff0e6d"),
    alt: "Pessoa segurando um smartphone.",
  },
  {
    title: "Gestão de redes sociais",
    detail: "Agenda de posts, aprovações, atendimento e métricas em um painel.",
    image: unsplash("1724862936518-ae7fcfc052c1"),
    alt: "Pessoa navegando em uma rede social no celular.",
  },
  {
    title: "Gestão de condomínios",
    detail: "Reservas, comunicados, portaria e finanças do condomínio organizados.",
    image: unsplash("1545324418-cc1a3fa10c00"),
    alt: "Prédio residencial visto de baixo.",
  },
  {
    title: "Documentos e PDFs",
    detail: "Geração, conversão e organização de documentos sem retrabalho.",
    image: unsplash("1583521214690-73421a1829a9"),
    alt: "Pilhas de documentos e pastas de arquivo.",
  },
];
