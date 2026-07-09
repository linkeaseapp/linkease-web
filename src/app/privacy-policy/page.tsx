import { createLegalPageMetadata, LegalPage } from "@/components/legal/LegalPage";

export const metadata = createLegalPageMetadata("privacy-policy");

export default function PrivacyPolicyPage() {
  return <LegalPage slug="privacy-policy" />;
}
