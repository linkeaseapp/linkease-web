import { createLegalPageMetadata, LegalPage } from "@/components/legal/LegalPage";

export const metadata = createLegalPageMetadata("cookie-policy");

export default function CookiePolicyPage() {
  return <LegalPage slug="cookie-policy" />;
}
