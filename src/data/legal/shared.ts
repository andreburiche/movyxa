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

/**
 * Dados jurídicos. Enquanto a empresa não tem CNPJ, os campos ficam `null` e as páginas identificam o
 * site só pela marca e pelos contatos. Ao preencher aqui, os dados entram sozinhos nos textos.
 */
export const legalEntity = {
  tradeName: "MOVYXA",
  legalName: null as string | null,
  cnpj: null as string | null,
  address: null as string | null,
  jurisdiction: null as string | null,
  dpoName: null as string | null,
  dpoEmail: null as string | null,
};

/** Junta só os dados já preenchidos: " (Razão Social, CNPJ 00, com sede em ...)" ou nada. */
export function entityDetails({ withAddress = false } = {}) {
  const { legalName, cnpj, address } = legalEntity;
  const parts = [legalName, cnpj && `CNPJ ${cnpj}`, withAddress && address && `com sede em ${address}`];
  const known = parts.filter(Boolean).join(", ");
  return known ? ` (${known})` : "";
}

/** Data ISO (AAAA-MM-DD) da última revisão dos documentos legais. */
export const LEGAL_UPDATED_AT = "2026-12-23";
