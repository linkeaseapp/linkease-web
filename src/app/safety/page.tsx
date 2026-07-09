import { createLegalPageMetadata, LegalPage } from "@/components/legal/LegalPage";

export const metadata = createLegalPageMetadata("safety");

export default function SafetyPage() {
  return <LegalPage slug="safety" />;
}
