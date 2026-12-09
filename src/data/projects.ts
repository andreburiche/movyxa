import { Brain, Building2, ClipboardList, FileText, Scale, FolderKanban, Landmark, LayoutDashboard, Network, ServerCog, type LucideIcon } from "lucide-react";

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
  href?: string;
}

export const projects: Project[] = [
  {
    slug: "psiconecta",
    name: "Psiconecta",
    category: "Saúde mental",
    description: "Gestão completa para profissionais e serviços de psicologia.",
    icon: Brain,
    accent: "#84cc16",
    mockup: "dashboard",
    href: "https://psiconecta.108.174.149.198.sslip.io/",
  },
  {
    slug: "carta-de-servicos",
    name: "Carta de Serviços",
    category: "Setor público",
    description: "Todos os serviços do órgão em um só lugar, com requisitos, prazos e canais de atendimento.",
    icon: FileText,
    accent: "#f59e0b",
    mockup: "services",
  },
  {
    slug: "portal-institucional",
    name: "Portal Institucional",
    category: "Presença digital",
    description: "Site oficial com notícias, agenda e informações da instituição, fácil de atualizar.",
    icon: Building2,
    accent: "#c8f031",
    mockup: "cases",
  },
  {
    slug: "intranet",
    name: "Intranet",
    category: "Comunicação interna",
    description: "Comunicados, documentos e ferramentas da equipe reunidos em um ambiente seguro.",
    icon: Network,
    accent: "#22d3ee",
    mockup: "services",
  },
  {
    slug: "sistema-de-gestao",
    name: "Sistema de Gerenciamento",
    category: "Gestão",
    description: "Controle de cadastros, processos e indicadores em um painel feito para a sua rotina.",
    icon: LayoutDashboard,
    accent: "#1fb54a",
    mockup: "dashboard",
  },
  {
    slug: "gestao-de-projetos",
    name: "Gestão de Projetos",
    category: "Produtividade",
    description: "Tarefas, prazos, responsáveis e andamento de cada projeto visíveis para toda a equipe.",
    icon: FolderKanban,
    accent: "#a3e635",
    mockup: "cases",
  },
  {
    slug: "gestao-de-sistemas",
    name: "Gestão de Sistemas",
    category: "Tecnologia",
    description: "Monitoramento, chamados e manutenção dos sistemas da organização em um só painel.",
    icon: ServerCog,
    accent: "#34d399",
    mockup: "dashboard",
  },
  {
    slug: "portal-da-transparencia",
    name: "Portal da Transparência",
    category: "Setor público",
    description: "Informações públicas organizadas de forma clara e acessível.",
    icon: Landmark,
    accent: "#2fd05a",
    mockup: "transparency",
  },
  {
    slug: "legislacao",
    name: "Legislação",
    category: "Setor público",
    description: "Leis, decretos e portarias publicados com busca por número, tema e data, sempre atualizados.",
    icon: Scale,
    accent: "#facc15",
    mockup: "services",
  },
  {
    slug: "formularios-interativos",
    name: "Formulários interativos",
    category: "Atendimento",
    description: "Pedidos, inscrições e pesquisas on-line com etapas, anexos e acompanhamento do andamento.",
    icon: ClipboardList,
    accent: "#4ade80",
    mockup: "cases",
  },
];
