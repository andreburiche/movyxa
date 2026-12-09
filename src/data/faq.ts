export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: "Quanto custa desenvolver um sistema ou site?",
    answer:
      "Cada projeto é único. O valor depende do escopo, das integrações e do prazo. Depois de uma conversa inicial, apresentamos uma proposta clara, com etapas e entregas definidas.",
  },
  {
    question: "Quanto tempo leva para ficar pronto?",
    answer:
      "Depende da complexidade. Trabalhamos com entregas por etapas, para que você acompanhe a evolução e comece a usar partes da solução o quanto antes.",
  },
  {
    question: "Preciso entender de tecnologia para contratar?",
    answer:
      "Não. Você nos conta o problema ou a ideia e nós transformamos isso em solução, explicando cada decisão de forma simples.",
  },
  {
    question: "Vocês dão suporte depois da entrega?",
    answer:
      "Sim. Acompanhamos a solução depois da implantação, com correções, melhorias e novas funcionalidades conforme o seu negócio cresce.",
  },
  {
    question: "Atendem órgãos públicos e instituições?",
    answer:
      "Sim. Desenvolvemos portais da transparência e serviços digitais pensados para instituições públicas, empresas e o terceiro setor.",
  },
  {
    question: "Como eu começo?",
    answer:
      "Clique em “Solicitar orçamento” e envie uma mensagem contando a sua necessidade. Nossa equipe retorna para entender os detalhes e propor o melhor caminho.",
  },
];
