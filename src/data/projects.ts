import { Brain, Dumbbell, Building2, ClipboardList, FileText, Scale, FolderKanban, Landmark, LayoutDashboard, Network, ServerCog, type LucideIcon } from "lucide-react";

export type ProjectMockupVariant = "dashboard" | "services" | "cases" | "transparency";

export interface Project {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: LucideIcon;
  /** Cor de destaque do mockup (hex). */
  accent: string;
  mockup: ProjectMockupVariant;
  /** Sem link: sistema já entregue, de uso interno do cliente (acesso restrito). */
  href?: string;
}

/** Modelo de demonstração do portal para câmaras (página estática em public/modelos). */
const camaraDemo = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/modelos/camara-municipal/index.html`;

export const projects: Project[] = [
  {
    slug: "psicovita",
    name: "PsicoVita",
    category: "Saúde mental",
    description: "Plataforma que conecta clínicas e profissionais de psicologia, com agenda e gestão completa.",
    icon: Brain,
    accent: "#c8f031",
    mockup: "dashboard",
    href: "https://psicovita.online/",
  },
  {
    slug: "lottafit",
    name: "lottaFit",
    category: "Academia e bem-estar",
    description: "Site da academia com planos, aulas e vitrine de parceiros como a Noxfit.",
    icon: Dumbbell,
    accent: "#8be03c",
    mockup: "cases",
    href: "https://www.lottafit.com.br/",
  },
  {
    slug: "portal-camaras",
    name: "Portal para Câmaras Municipais",
    category: "Setor público, com demonstração",
    description: "Sessões ao vivo, painel de votação, leis com busca e transparência no padrão do TCE. Abra o modelo de exemplo.",
    icon: Landmark,
    accent: "#8be03c",
    mockup: "transparency",
    href: camaraDemo,
  },
  {
    slug: "carta-de-servicos",
    name: "Carta de Serviços",
    category: "Setor público",
    description: "Todos os serviços do órgão em um só lugar, com requisitos, prazos e canais de atendimento.",
    icon: FileText,
    accent: "#8be03c",
    mockup: "services",
    href: `${camaraDemo}#carta`,
  },
  {
    slug: "portal-institucional",
    name: "Portal Institucional",
    category: "Presença digital",
    description: "Site oficial com notícias, agenda e informações da instituição, fácil de atualizar.",
    icon: Building2,
    accent: "#2fc35a",
    mockup: "cases",
  },
  {
    slug: "intranet",
    name: "Intranet",
    category: "Comunicação interna",
    description: "Comunicados, documentos e ferramentas da equipe reunidos em um ambiente seguro.",
    icon: Network,
    accent: "#c8f031",
    mockup: "services",
  },
  {
    slug: "sistema-de-gestao",
    name: "Sistema de Gerenciamento",
    category: "Gestão",
    description: "Controle de cadastros, processos e indicadores em um painel feito para a sua rotina.",
    icon: LayoutDashboard,
    accent: "#8be03c",
    mockup: "dashboard",
  },
  {
    slug: "gestao-de-projetos",
    name: "Gestão de Projetos",
    category: "Produtividade",
    description: "Tarefas, prazos, responsáveis e andamento de cada projeto visíveis para toda a equipe.",
    icon: FolderKanban,
    accent: "#2fc35a",
    mockup: "cases",
  },
  {
    slug: "gestao-de-sistemas",
    name: "Gestão de Sistemas",
    category: "Tecnologia",
    description: "Monitoramento, chamados e manutenção dos sistemas da organização em um só painel.",
    icon: ServerCog,
    accent: "#c8f031",
    mockup: "dashboard",
  },
  {
    slug: "portal-da-transparencia",
    name: "Portal da Transparência",
    category: "Setor público",
    description: "Informações públicas organizadas de forma clara e acessível.",
    icon: Landmark,
    accent: "#8be03c",
    mockup: "transparency",
    href: `${camaraDemo}#transparencia`,
  },
  {
    slug: "legislacao",
    name: "Legislação",
    category: "Setor público",
    description: "Leis, decretos e portarias publicados com busca por número, tema e data, sempre atualizados.",
    icon: Scale,
    accent: "#2fc35a",
    mockup: "services",
    href: `${camaraDemo}#legislacao`,
  },
  {
    slug: "formularios-interativos",
    name: "Formulários interativos",
    category: "Atendimento",
    description: "Pedidos, inscrições e pesquisas on-line com etapas, anexos e acompanhamento do andamento.",
    icon: ClipboardList,
    accent: "#c8f031",
    mockup: "cases",
  },
];
