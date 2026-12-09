import { LEGAL_UPDATED_AT, legalEntity as e, pending, type LegalDocument } from "./shared";

const controller = `${pending(e.legalName, "razão social")}, inscrita no CNPJ ${pending(e.cnpj, "CNPJ")}, com sede em ${pending(e.address, "endereço")}`;

export const privacyPolicy: LegalDocument = {
  title: "Política de Privacidade",
  summary:
    "Este site é institucional: não possui formulários, não utiliza cookies e não coleta dados pessoais de forma ativa. Aqui explicamos, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), como tratamos as poucas informações técnicas envolvidas na sua visita.",
  updatedAt: LEGAL_UPDATED_AT,
  sections: [
    {
      id: "controlador",
      title: "Quem é o controlador",
      paragraphs: [
        `O controlador dos dados é a ${e.tradeName} (${controller}).`,
      ],
    },
    {
      id: "dados",
      title: "Quais dados são tratados",
      paragraphs: [
        "Não pedimos nome, e-mail, telefone ou qualquer outro dado pessoal neste site.",
        "Como em qualquer site, o provedor de hospedagem pode registrar dados técnicos de acesso para garantir segurança e funcionamento:",
      ],
      items: [
        "endereço IP e porta de origem;",
        "data e hora do acesso;",
        "página acessada, navegador e sistema operacional.",
      ],
    },
    {
      id: "finalidade",
      title: "Finalidade e base legal",
      paragraphs: [
        "Os registros técnicos são usados apenas para segurança, prevenção de fraudes e estabilidade do site. A base legal é o cumprimento de obrigação legal (art. 7º, II, da LGPD, combinado com o art. 15 do Marco Civil da Internet) e o legítimo interesse (art. 7º, IX).",
        "Não usamos esses dados para publicidade, criação de perfis ou decisões automatizadas.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies e tecnologias de rastreamento",
      paragraphs: [
        "Este site não utiliza cookies, pixels, ferramentas de analytics ou qualquer tecnologia de rastreamento. As fontes e imagens são servidas pelo próprio site, sem requisições a serviços de terceiros durante a navegação.",
        "Se isso mudar, esta política será atualizada e pediremos o seu consentimento antes de ativar qualquer recurso não essencial.",
      ],
    },
    {
      id: "links-externos",
      title: "Links para outros sites",
      paragraphs: [
        "Os botões de contato levam ao WhatsApp da MOVYXA e os ícones de redes sociais levam ao WhatsApp e ao Instagram. Ao acessá-los, você passa a estar sujeito à política de privacidade da Meta, que é a controladora dos dados tratados naquela plataforma.",
      ],
    },
    {
      id: "compartilhamento",
      title: "Compartilhamento e retenção",
      paragraphs: [
        "Não vendemos nem compartilhamos dados pessoais. O provedor de hospedagem atua como operador, tratando os registros técnicos em nosso nome.",
        "Os registros de acesso são mantidos pelo prazo legal de 6 (seis) meses e depois eliminados, salvo ordem judicial em contrário.",
      ],
    },
    {
      id: "direitos",
      title: "Seus direitos como titular",
      paragraphs: ["Nos termos do art. 18 da LGPD, você pode solicitar a qualquer momento:"],
      items: [
        "confirmação da existência de tratamento e acesso aos dados;",
        "correção de dados incompletos, inexatos ou desatualizados;",
        "anonimização, bloqueio ou eliminação de dados desnecessários;",
        "portabilidade e informação sobre compartilhamentos;",
        "revogação de consentimento, quando aplicável;",
        "reclamação à Autoridade Nacional de Proteção de Dados (ANPD).",
      ],
    },
    {
      id: "seguranca",
      title: "Segurança",
      paragraphs: [
        "O site é servido por conexão criptografada (HTTPS) e não armazena dados pessoais em banco de dados. Adotamos medidas técnicas e administrativas compatíveis com os riscos do tratamento.",
      ],
    },
    {
      id: "encarregado",
      title: "Encarregado (DPO) e contato",
      paragraphs: [
        `Encarregado pelo tratamento de dados: ${pending(e.dpoName, "nome do encarregado")}.`,
        `Para exercer seus direitos ou tirar dúvidas, escreva para ${pending(e.dpoEmail, "e-mail do encarregado")}. Responderemos em até 15 dias.`,
      ],
    },
    {
      id: "alteracoes",
      title: "Alterações desta política",
      paragraphs: [
        "Esta política pode ser atualizada para refletir mudanças no site ou na legislação. A data da última atualização fica sempre indicada no topo da página.",
      ],
    },
  ],
};
