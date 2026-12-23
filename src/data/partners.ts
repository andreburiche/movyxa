/**
 * Clientes e parceiros exibidos na faixa logo abaixo do topo da home.
 * Enquanto a lista estiver vazia, a faixa não aparece.
 * Para incluir: salve o logo em /public/parceiros/ (SVG ou PNG com fundo transparente)
 * e adicione { name: "Prefeitura de ...", logo: "/parceiros/arquivo.svg" }.
 * Só inclua quem autorizou o uso do nome e do logo.
 */
export interface Partner {
  name: string;
  logo?: string;
  /** Logos quase quadrados ficam um pouco mais altos para ter o mesmo peso visual. */
  square?: boolean;
  /** Logos de letras grossas (ex.: lottaFit) ficam um pouco menores para não pesar mais que os outros. */
  compact?: boolean;
  href?: string;
}

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const partners: Partner[] = [
  { name: "Maré Cultura e Turismo Maricá", logo: `${base}/parceiros/mare.png` },
  // Fora da faixa por enquanto (pedido do cliente em 09/12/2026):
  // { name: "CODEMAR Maricá Desenvolvimento", logo: `${base}/parceiros/codemar.png`, square: true },
  { name: "Instituto Arte & Performance", logo: `${base}/parceiros/instituto-arte-performance.png` },
  {
    name: "Cabral Arquitetura",
    logo: `${base}/parceiros/cabral-arquitetura.png`,
    square: true,
    href: "http://www.cabralarquitetura.com.br/",
  },
  { name: "Conexão do Povo", logo: `${base}/parceiros/conexao-do-povo.png` },
  { name: "PsicoVita", logo: `${base}/parceiros/psicovita.png`, href: "https://psicovita.online/" },
  { name: "lottaFit", logo: `${base}/parceiros/lottafit.png`, compact: true, href: "https://www.lottafit.com.br/" },
];
