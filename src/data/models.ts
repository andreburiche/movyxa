import {
  BedDouble,
  Bike,
  Building2,
  Car,
  Coffee,
  Gift,
  Hammer,
  Landmark,
  LayoutDashboard,
  PawPrint,
  Sailboat,
  Scissors,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

/** Modelos de sites prontos da MOVYXA (empresas fictícias), publicados em movyxa-modelos.vercel.app. */
export const MODELS_URL = "https://movyxa-modelos.vercel.app/";

export interface SiteModel {
  segment: string;
  name: string;
  feature: string;
  href: string;
  image: string;
  icon: LucideIcon;
}

const base = "https://movyxa-modelos.vercel.app";

/**
 * Modelos premium (vídeo em tela cheia, animações). Fonte: pasta _modelos-premium/ (site estático).
 * Troque a URL abaixo se o projeto na Vercel tiver outro endereço.
 */
export const PREMIUM_MODELS_URL = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/modelos`;
const premium = PREMIUM_MODELS_URL;
/** Os modelos premium são páginas estáticas do próprio portal (public/modelos/<nome>/index.html). */
const page = (slug: string) => `${premium}/${slug}/index.html`;
const thumb = (id: number) => `https://assets.mixkit.co/videos/${id}/${id}-thumb-720-0.jpg`;

export const siteModels: SiteModel[] = [
  { segment: "Câmaras municipais", name: "Câmara de Porto Esmeralda", feature: "Transparência e Carta de Serviços", href: page("camara-municipal"), image: thumb(2621), icon: Landmark },
  { segment: "Imobiliárias e incorporadoras", name: "Residencial Solar Atlântico", feature: "Plantas e visita agendada", href: page("solar-atlantico"), image: thumb(49845), icon: Building2 },
  { segment: "Hotéis e pousadas", name: "Varanda do Mar Hotel", feature: "Consulta de datas", href: page("varanda-hotel"), image: thumb(44500), icon: BedDouble },
  { segment: "Cafeterias", name: "Coado Café", feature: "Cardápio com pedido", href: page("coado-cafe"), image: thumb(816), icon: Coffee },
  { segment: "Turismo e passeios", name: "Maré Charter", feature: "Reserva de data", href: page("mare-charter"), image: thumb(27539), icon: Sailboat },
  { segment: "Marcas e produtos", name: "Ventura E-Bikes", feature: "Configurador de produto", href: page("ventura"), image: thumb(40875), icon: Bike },
  { segment: "Software e SaaS", name: "Órbita", feature: "Planos e teste grátis", href: page("orbita"), image: thumb(30), icon: LayoutDashboard },
  { segment: "Barbearias e salões", name: "Barbearia Navalha de Ouro", feature: "Agendamento online", href: `${base}/barbearia`, image: `${base}/barbearia-0.jpg`, icon: Scissors },
  { segment: "Restaurantes e lanchonetes", name: "Sabor da Praça Lanches", feature: "Cardápio com pedido", href: `${base}/lanchonete`, image: `${base}/lanchonete-0.jpg`, icon: UtensilsCrossed },
  { segment: "Oficinas e autopeças", name: "Auto Center Rota 106", feature: "Orçamento online", href: `${base}/oficina`, image: `${base}/oficina-0.jpg`, icon: Car },
  { segment: "Pet shops e clínicas", name: "Patas & Cia Pet Center", feature: "Agendamento online", href: `${base}/petshop`, image: `${base}/petshop-0.jpg`, icon: PawPrint },
  { segment: "Serviços e obras", name: "Ferreira Reformas e Elétrica", feature: "Orçamento online", href: `${base}/servicos`, image: `${base}/servicos-0.jpg`, icon: Hammer },
  { segment: "Lojas e comércio", name: "Empório Lagoa Presentes", feature: "Vitrine com reserva", href: `${base}/loja`, image: `${base}/loja-0.jpg`, icon: Gift },
];

/** Página /sites (pequenos negócios): começa pelos mais comuns; ficam de fora câmaras e software. */
const SMALL_BUSINESS = [
  "Barbearia Navalha de Ouro",
  "Sabor da Praça Lanches",
  "Patas & Cia Pet Center",
  "Auto Center Rota 106",
  "Empório Lagoa Presentes",
  "Ferreira Reformas e Elétrica",
  "Coado Café",
  "Varanda do Mar Hotel",
  "Maré Charter",
];
export const smallBusinessModels = SMALL_BUSINESS.flatMap((name) => siteModels.filter((model) => model.name === name));
