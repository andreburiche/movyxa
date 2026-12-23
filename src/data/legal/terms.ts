import { entityDetails, LEGAL_UPDATED_AT, legalEntity as e, type LegalDocument } from "./shared";

export const termsOfUse: LegalDocument = {
  title: "Termos de Uso",
  summary:
    "Estas são as regras para uso do site institucional da MOVYXA. Ao navegar por ele, você concorda com os termos abaixo.",
  updatedAt: LEGAL_UPDATED_AT,
  sections: [
    {
      id: "sobre",
      title: "Sobre o site",
      paragraphs: [
        `Este site é mantido pela ${e.tradeName}${entityDetails()} e tem caráter exclusivamente informativo, apresentando nossos serviços, projetos e formas de contato.`,
      ],
    },
    {
      id: "uso",
      title: "Uso adequado",
      paragraphs: ["Ao utilizar o site, você se compromete a não:"],
      items: [
        "tentar acessar áreas, sistemas ou dados sem autorização;",
        "praticar atos que prejudiquem o funcionamento, a segurança ou a disponibilidade do site;",
        "utilizar o conteúdo para fins ilícitos ou que violem direitos de terceiros.",
      ],
    },
    {
      id: "propriedade",
      title: "Propriedade intelectual",
      paragraphs: [
        "Marca, logotipo, textos, imagens, layout e código deste site pertencem à MOVYXA ou são usados com autorização. A reprodução, total ou parcial, depende de autorização prévia por escrito.",
        "Os projetos exibidos são apresentados como portfólio e podem ter marcas de clientes e parceiros, que continuam pertencendo aos seus respectivos titulares.",
      ],
    },
    {
      id: "links",
      title: "Links externos",
      paragraphs: [
        "O site contém links para plataformas de terceiros, como o WhatsApp e o Instagram. Não temos controle sobre esses serviços e não nos responsabilizamos pelo seu conteúdo ou pelas suas práticas de privacidade.",
      ],
    },
    {
      id: "responsabilidade",
      title: "Limitação de responsabilidade",
      paragraphs: [
        "Buscamos manter as informações corretas e atualizadas, mas elas não constituem proposta comercial. Escopo, prazos e valores de qualquer serviço são definidos apenas em contrato específico.",
        "Não garantimos que o site ficará disponível sem interrupções, embora adotemos boas práticas para isso.",
      ],
    },
    {
      id: "privacidade",
      title: "Privacidade",
      paragraphs: [
        "O tratamento de dados pessoais segue a nossa Política de Privacidade, elaborada conforme a LGPD.",
      ],
    },
    {
      id: "alteracoes",
      title: "Alterações",
      paragraphs: [
        "Estes termos podem ser atualizados a qualquer momento. A versão vigente é sempre a publicada nesta página, com a data da última atualização.",
      ],
    },
    {
      id: "foro",
      title: "Legislação e foro",
      paragraphs: [
        `Estes termos são regidos pelas leis brasileiras. ${
          e.jurisdiction
            ? `Fica eleito o foro da comarca de ${e.jurisdiction}, ressalvado o direito do consumidor de ajuizar ações em seu domicílio.`
            : "O foro é o definido pela lei, e o consumidor pode ajuizar ações em seu domicílio."
        }`,
      ],
    },
  ],
};
