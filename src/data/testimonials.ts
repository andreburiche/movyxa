export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /**
   * `true` = texto de EXEMPLO. Depoimentos de exemplo aparecem apenas em desenvolvimento
   * (`npm run dev`), com uma etiqueta "Exemplo", e NÃO entram no build de produção.
   * Substitua pelos depoimentos reais dos seus clientes e mude para `false`.
   */
  isExample: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Saímos de planilhas soltas para um sistema que a equipe inteira usa no dia a dia. O atendimento próximo fez toda a diferença.",
    name: "Nome do cliente",
    role: "Cargo · Empresa",
    isExample: true,
  },
  {
    quote:
      "Eles entenderam o nosso processo antes de propor qualquer tecnologia. O resultado ficou simples de usar e rápido.",
    name: "Nome do cliente",
    role: "Cargo · Instituição",
    isExample: true,
  },
  {
    quote:
      "A automação que desenvolveram eliminou tarefas repetitivas e liberou a equipe para o que realmente importa.",
    name: "Nome do cliente",
    role: "Cargo · Empresa",
    isExample: true,
  },
];
