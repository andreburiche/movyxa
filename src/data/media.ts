/**
 * Mídias reais da home (bancos gratuitos com licença livre para uso comercial).
 *
 * - Vídeos: Mixkit (https://mixkit.co/license/#videoFree) — uso livre, sem atribuição obrigatória.
 * - Fotos: Unsplash (https://unsplash.com/license) — uso livre, sem atribuição obrigatória.
 *
 * Os arquivos são carregados direto da CDN de cada banco. Para hospedar localmente,
 * baixe-os para /public/media e troque as URLs abaixo.
 */

const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;

const mixkit = (id: number, quality: 720 | 1080) =>
  `https://assets.mixkit.co/videos/${id}/${id}-${quality}.mp4`;

export interface VideoMedia {
  desktop: string;
  mobile: string;
  poster: string;
}

export const media = {
  /** Mixkit #41642 — programador trabalhando com código em monitores. */
  heroVideo: {
    desktop: mixkit(41642, 1080),
    mobile: mixkit(41642, 720),
    poster: unsplash("1555066931-4365d14bab8c", 1920),
  } satisfies VideoMedia,

  /** Mixkit #4809 — equipe em reunião de trabalho (vista de cima). */
  contactVideo: {
    desktop: mixkit(4809, 1080),
    mobile: mixkit(4809, 720),
    poster: unsplash("1521737604893-d14cc237f11d", 1920),
  } satisfies VideoMedia,

  about: {
    main: {
      src: unsplash("1522071820081-009f0129c71c", 1200),
      alt: "Equipe de desenvolvimento reunida em volta de notebooks, colaborando em um projeto.",
    },
    secondary: {
      src: unsplash("1629904853893-c2c8981a1dc5", 800),
      alt: "Duas pessoas programando lado a lado em monitores com código.",
    },
  },

  problems: {
    src: unsplash("1551434678-e076c223a692", 1000),
    alt: "Profissional analisando um sistema em um escritório claro e moderno.",
  },

  faq: {
    src: unsplash("1521791136064-7986c2920216", 900),
    alt: "Aperto de mãos fechando uma parceria.",
  },

  /** Mesma ordem de `processSteps` (src/data/process.ts). */
  process: [
    unsplash("1521737604893-d14cc237f11d", 1100), // Entendemos — conversa com a equipe
    unsplash("1587440871875-191322ee64b0", 1100), // Planejamos — rascunhos e fluxos no papel
    unsplash("1461749280684-dccba630e2f6", 1100), // Desenvolvemos — código na tela
    unsplash("1603201667230-bd139210db18", 1100), // Implantamos — equipe validando a entrega
    unsplash("1460925895917-afdab827c52f", 1100), // Evoluímos — acompanhamento de métricas
  ],

  /** Mesma ordem de `solutions` (src/data/solutions.ts). */
  services: [
    unsplash("1555066931-4365d14bab8c", 1200), // Sistemas sob medida — código no notebook
    unsplash("1547658719-da2b51169166", 1000), // Sites — monitor com produtos digitais
    unsplash("1551288049-bebda4e38f71", 800), // Portais da Transparência — painéis de dados
    unsplash("1716191299980-a6e8827ba10b", 800), // Automação — braço robótico
    unsplash("1558494949-ef010cbdcc31", 1000), // Integrações e APIs — rede de cabos
    unsplash("1677442135703-1787eea5ce01", 1000), // Inteligência Artificial — circuito em forma de cérebro
  ],
} as const;
