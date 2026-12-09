import {
  Handshake,
  MousePointerClick,
  Puzzle,
  RefreshCw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export interface Differential {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const differentials: Differential[] = [
  { icon: Handshake, title: "Atendimento próximo", description: "Entendemos a realidade antes de propor tecnologia." },
  { icon: Puzzle, title: "Soluções sob medida", description: "O produto se adapta ao processo — não o contrário." },
  { icon: MousePointerClick, title: "UX/UI", description: "Sistemas pensados também para quem realmente vai utilizar." },
  { icon: ShieldCheck, title: "Segurança e qualidade", description: "Desenvolvimento com processos de validação e testes." },
  { icon: RefreshCw, title: "Evolução contínua", description: "O projeto pode continuar crescendo depois da implantação." },
];
