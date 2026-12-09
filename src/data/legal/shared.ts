export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface LegalDocument {
  title: string;
  summary: string;
  updatedAt: string;
  sections: LegalSection[];
}

/** Campos jurídicos ainda não definidos ficam `null` e aparecem sinalizados no texto. */
export const legalEntity = {
  tradeName: "MOVYXA",
  legalName: null as string | null,
  cnpj: null as string | null,
  address: null as string | null,
  jurisdiction: null as string | null,
  dpoName: null as string | null,
  dpoEmail: null as string | null,
};

export function pending(value: string | null, label: string) {
  return value ?? `[${label} a definir]`;
}

/** Data ISO (AAAA-MM-DD) da última revisão dos documentos legais. */
export const LEGAL_UPDATED_AT = "2026-09-30";
