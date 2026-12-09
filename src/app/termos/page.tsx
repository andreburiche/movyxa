import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { termsOfUse } from "@/data/legal/terms";

export const metadata: Metadata = {
  title: termsOfUse.title,
  description: "Regras de uso do site institucional da MOVYXA.",
};

export default function TermsPage() {
  return <LegalPage document={termsOfUse} />;
}
