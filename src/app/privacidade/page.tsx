import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { privacyPolicy } from "@/data/legal/privacy";

export const metadata: Metadata = {
  title: privacyPolicy.title,
  description: "Como a MOVYXA trata dados pessoais neste site, conforme a LGPD.",
};

export default function PrivacyPage() {
  return <LegalPage document={privacyPolicy} />;
}
