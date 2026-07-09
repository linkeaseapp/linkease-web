import { createLegalPageMetadata, LegalPage } from "@/components/legal/LegalPage";

export const metadata = createLegalPageMetadata("faq");

export default function FaqPage() {
  return <LegalPage slug="faq" />;
}
