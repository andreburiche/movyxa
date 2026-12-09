import {
  Building2,
  FileSpreadsheet,
  Lightbulb,
  Timer,
  Unplug,
  type LucideIcon,
} from "lucide-react";

export interface Problem {
  icon: LucideIcon;
  question: string;
  /** Cor do ícone (hex); o fundo usa a mesma cor com transparência. */
  color: string;
}

/** Ordem pensada para fluxo em colunas (3 à esquerda, 2 à direita) no desktop. */
export const problems: Problem[] = [
  { icon: FileSpreadsheet, color: "#12803a", question: "Sua equipe ainda depende de planilhas para controlar processos?" },
  { icon: Unplug, color: "#0b5d2c", question: "Você precisa integrar sistemas que não conversam entre si?" },
  { icon: Timer, color: "#4f9a12", question: "Existe um processo repetitivo consumindo horas da equipe?" },
  { icon: Building2, color: "#12803a", question: "Sua instituição precisa disponibilizar informações de forma mais simples?" },
  { icon: Lightbulb, color: "#0b5d2c", question: "Tem uma ideia de sistema, mas não sabe como transformá-la em produto?" },
];
