import {
  AudioLines,
  BookOpenCheck,
  Building,
  Clapperboard,
  FileStack,
  Map as MapIcon,
  Package,
  Scissors,
  Swords,
  type LucideIcon,
} from "lucide-react";

export interface Product {
  name: string;
  category: string;
  description: string;
  icon: LucideIcon;
  /** Post de apresentação no Instagram da MOVYXA. */
  href: string;
}

const post = (id: string) => `https://www.instagram.com/movyxa.tecnologia/p/${id}/`;

/** Produtos apresentados no Instagram (@movyxa.tecnologia), do mais recente ao mais antigo. */
export const products: Product[] = [
  {
    name: "PDF+",
    category: "Documentos",
    description: "Junta, converte e remove páginas de PDFs em um só lugar.",
    icon: FileStack,
    href: post("DenUi0stnqD"),
  },
  {
    name: "Áudio → Texto",
    category: "Inteligência artificial",
    description: "Transcreve áudios e vídeos sem enviar os arquivos para um servidor.",
    icon: AudioLines,
    href: post("DenUbu6tSZU"),
  },
  {
    name: "Roteiro",
    category: "Produção audiovisual",
    description: "Da ideia à produção: roteiros organizados e escritos em equipe.",
    icon: Clapperboard,
    href: post("DenUPqdt7YY"),
  },
  {
    name: "Condomínio+",
    category: "Gestão condominial",
    description: "Despesas, comunicação, reservas e segurança do condomínio.",
    icon: Building,
    href: post("DenUIOZt6UO"),
  },
  {
    name: "BarberPro",
    category: "SaaS para barbearias",
    description: "Agenda, financeiro e fidelização de clientes em um único lugar.",
    icon: Scissors,
    href: post("DenT_vMtTTB"),
  },
  {
    name: "TurismoEdu Maricá",
    category: "Turismo e educação",
    description: "Praias, trilhas, história e cultura da cidade para explorar e aprender.",
    icon: MapIcon,
    href: post("DenM7OFxoZ0"),
  },
  {
    name: "Estoque Niterói",
    category: "Controle de estoque",
    description: "Saber o que tem, onde está e quando repor, com menos perdas.",
    icon: Package,
    href: post("Deg4v82xS-r"),
  },
  {
    name: "As Cinzas de Valdris",
    category: "Jogo com IA",
    description: "Aventura de fantasia em que a IA conduz a história conforme suas escolhas.",
    icon: Swords,
    href: post("Deg4cVVREaY"),
  },
  {
    name: "Prova Online",
    category: "Educação",
    description: "Provas, simulados e gamificação para professores, alunos e escolas.",
    icon: BookOpenCheck,
    href: post("DegDPa0taNx"),
  },
];
