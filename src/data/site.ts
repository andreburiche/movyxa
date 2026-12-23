export type SocialNetwork = "instagram" | "whatsapp" | "linkedin" | "youtube";

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

/** Link do WhatsApp da MOVYXA com uma mensagem pronta. */
export const whatsappLink = (message: string) =>
  `https://wa.me/5521968880839?text=${encodeURIComponent(message)}`;

export const siteConfig = {
  name: "MOVYXA",
  tagline: "Gestão que move",
  description:
    "A MOVYXA desenvolve sistemas sob medida, plataformas SaaS, sites, portais da transparência, automações, integrações e soluções com Inteligência Artificial.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.movyxa.com.br",
  contact: {
    label: "Chamar no WhatsApp",
    href: "https://wa.me/5521968880839?text=Ol%C3%A1%2C%20MOVYXA!%20Quero%20conversar%20sobre%20um%20projeto.",
    whatsapp: "(21) 96888-0839",
  },
  instagram: "https://www.instagram.com/movyxa.tecnologia/",
} as const;

export const socialLinks: SocialLink[] = [
  {
    network: "whatsapp",
    label: "WhatsApp da MOVYXA: (21) 96888-0839",
    href: "https://wa.me/5521968880839?text=Ol%C3%A1%2C%20MOVYXA!%20Quero%20conversar%20sobre%20um%20projeto.",
  },
  {
    network: "instagram",
    label: "Instagram da MOVYXA",
    href: "https://www.instagram.com/movyxa.tecnologia/",
  },
];

export const mainNav: NavItem[] = [
  { label: "Início", href: "/#inicio" },
  { label: "Soluções", href: "/#solucoes" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Modelos", href: "/#modelos" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Processo", href: "/#processo" },
  { label: "Contato", href: "/#contato" },
];

export const legalLinks: NavItem[] = [
  { label: "Política de Privacidade", href: "/privacidade/" },
  { label: "Termos de Uso", href: "/termos/" },
];
