import { createLegalPageMetadata, LegalPage } from "@/components/legal/LegalPage";

export const metadata = createLegalPageMetadata("terms-of-use-eula");

export default function TermsOfUseEulaPage() {
  return <LegalPage slug="terms-of-use-eula" />;
}
