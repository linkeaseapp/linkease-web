import type { LegalPageContent } from "./types";
import { cookiePolicyPage } from "./pages/cookie-policy";
import { faqPage } from "./pages/faq";
import { partnerAgreementPage } from "./pages/terms-for-partners-and-partner-agreement";
import { privacyPolicyPage } from "./pages/privacy-policy";
import { safetyPage } from "./pages/safety";
import { termsOfUseEulaPage } from "./pages/terms-of-use-eula";

export const legalPagesBySlug: Record<string, LegalPageContent> = {
  "privacy-policy": privacyPolicyPage,
  "cookie-policy": cookiePolicyPage,
  "terms-of-use-eula": termsOfUseEulaPage,
  safety: safetyPage,
  "terms-for-partners-and-partner-agreement": partnerAgreementPage,
  faq: faqPage,
};

export function getLegalPage(slug: string): LegalPageContent | undefined {
  return legalPagesBySlug[slug];
}
