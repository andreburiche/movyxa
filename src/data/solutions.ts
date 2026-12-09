import {
  BrainCircuit,
  Cable,
  CodeXml,
  Landmark,
  MonitorSmartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface Solution {
  icon: LucideIcon;
  title: string;
  /** Rótulo curto usado na faixa do hero. */
  shortTitle: string;
  description: string;
}

export const solutions: Solution[] = [
  {
    icon: CodeXml,
    title: "Sistemas e plataformas sob medida",
    shortTitle: "Sistemas sob medida",
    description: "Soluções desenvolvidas para processos e necessidades específicas.",
  },
  {
    icon: MonitorSmartphone,
    title: "Sites institucionais e comerciais",
    shortTitle: "Sites profissionais",
    description: "Presença digital moderna, responsiva e profissional.",
  },
  {
    icon: Landmark,
    title: "Portais da Transparência",
    shortTitle: "Portal da Transparência",
    description: "Informação organizada, acessível e pensada para instituições públicas.",
  },
  {
    icon: Workflow,
    title: "Automação de processos",
    shortTitle: "Automação de processos",
    description: "Menos tarefas repetitivas e mais produtividade para sua equipe.",
  },
  {
    icon: Cable,
    title: "Integrações e APIs",
    shortTitle: "Integrações e APIs",
    description: "Conectamos sistemas, dados e serviços.",
  },
  {
    icon: BrainCircuit,
    title: "Inteligência Artificial",
    shortTitle: "Inteligência Artificial",
    description: "IA aplicada a processos e produtos digitais.",
  },
];
