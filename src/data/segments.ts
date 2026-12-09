import {
  Building2,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Landmark,
  Store,
  type LucideIcon,
} from "lucide-react";

export interface Segment {
  icon: LucideIcon;
  label: string;
}

export const segments: Segment[] = [
  { icon: Landmark, label: "Setor Público" },
  { icon: Building2, label: "Empresas" },
  { icon: HeartPulse, label: "Saúde" },
  { icon: GraduationCap, label: "Educação" },
  { icon: HandHeart, label: "Terceiro Setor" },
  { icon: Store, label: "Comércio e Serviços" },
];
