import { Compass, Rocket, Search, TrendingUp, Wrench, type LucideIcon } from "lucide-react";

export interface ProcessStep {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  { number: "01", icon: Search, title: "Entendemos", description: "Conhecemos sua necessidade, processo e objetivo." },
  { number: "02", icon: Compass, title: "Planejamos", description: "Definimos a melhor solução, arquitetura e experiência." },
  { number: "03", icon: Wrench, title: "Desenvolvemos", description: "Transformamos o planejamento em um produto funcional." },
  { number: "04", icon: Rocket, title: "Implantamos", description: "Colocamos a solução em funcionamento." },
  { number: "05", icon: TrendingUp, title: "Evoluímos", description: "Acompanhamos, corrigimos e desenvolvemos novas funcionalidades." },
];
