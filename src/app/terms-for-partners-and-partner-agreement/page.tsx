import { createLegalPageMetadata, LegalPage } from "@/components/legal/LegalPage";

export const metadata = createLegalPageMetadata(
  "terms-for-partners-and-partner-agreement",
);

export default function PartnerAgreementPage() {
  return (
    <LegalPage slug="terms-for-partners-and-partner-agreement" />
  );
}
