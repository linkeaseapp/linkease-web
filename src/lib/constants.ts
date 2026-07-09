export const SITE_URL = "https://linkease.app";

export const APP_STORE_URL =
  "https://apps.apple.com/de/app/linkease-for-travel-families/id6743674626";
export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.techdot.travel&hl=en";

export const LEMON_CHECKOUT = {
  bundle:
    "https://linkeaseapp.lemonsqueezy.com/checkout/buy/76e02dbc-89ac-47c2-922a-bd982956499b",
  atlas:
    "https://linkeaseapp.lemonsqueezy.com/checkout/buy/adc7144a-ddb1-49cb-8a42-65b55d7dce9b",
  calendar:
    "https://linkeaseapp.lemonsqueezy.com/checkout/buy/44556059-d9cc-458e-b340-8ef46e334857",
};

export const STRIPE_PARTNER_URL =
  "https://buy.stripe.com/bJebJ1eFw5ZF4SSg88bo404";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/worldschoolingatlas/", label: "Atlas & Calendar" },
  { href: "/blog/", label: "Blog" },
  { href: "/partners/", label: "Partner with Us" },
  { href: "/faq/", label: "FAQ" },
] as const;

export const FOOTER_LINKS = {
  product: [
    { href: "/worldschoolingatlas/", label: "Worldschooling Atlas" },
    { href: "/partners/", label: "Partner Program" },
    { href: "/blog/", label: "Blog" },
  ],
  legal: [
    { href: "/privacy-policy/", label: "Privacy Policy" },
    { href: "/cookie-policy/", label: "Cookie Policy" },
    { href: "/terms-of-use-eula/", label: "Terms of Use" },
    { href: "/safety/", label: "Safety" },
    {
      href: "/terms-for-partners-and-partner-agreement/",
      label: "Partner Agreement",
    },
  ],
};
