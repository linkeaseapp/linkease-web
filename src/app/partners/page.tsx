import type { Metadata } from "next";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { PageShell } from "@/components/PageShell";
import { STRIPE_PARTNER_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Partner with Us",
  description:
    "Join our exclusive network of family-friendly places and connect with hundreds of traveling families.",
};

const benefits = [
  {
    title: "Enhanced Visibility",
    text: "Your location appears as a special marker on our interactive map.",
  },
  {
    title: "Targeted Audience",
    text: "Connect directly with worldschooling and traveling families actively seeking places like yours.",
  },
  {
    title: "Smart Filtering",
    text: "Families can filter by location type, amenities and offerings.",
  },
  {
    title: "Direct Referrals",
    text: "We link directly to your website or booking form — no intermediaries.",
  },
];

const placeTypes = [
  "Community Hubs",
  "Family Camps",
  "Volunteering Projects",
  "Coliving Spaces",
  "Activity Bases",
  "Regeneration Retreats",
  "Family Stays",
  "Educational Centers",
];

export default function PartnersPage() {
  return (
    <PageShell toggleId="le-partners-nav-toggle">
      <main className="legal-page" style={{ maxWidth: 980 }}>
        <p className="le-eyebrow">Partner Program</p>
        <h1>Become a LinkEase Partner</h1>
        <p>
          Join our exclusive network of family-friendly places and connect with
          hundreds of traveling families looking for their next destination.
        </p>
        <p>
          <a
            href={STRIPE_PARTNER_URL}
            className="le-btn le-btn-primary"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-flex", marginTop: 12 }}
          >
            Join as a Partner · $99/year
          </a>
        </p>

        <h2>Why Partner With LinkEase?</h2>
        <p>
          Connect your worldschooling hub, forest camp, summer camp, or coliving
          space with hundreds of traveling families actively seeking places like
          yours.
        </p>
        <div className="blog-grid">
          {benefits.map((item) => (
            <article className="blog-card" key={item.title}>
              <div className="blog-card-body">
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>

        <h2>Who Can Join as a Partner?</h2>
        <ul>
          {placeTypes.map((type) => (
            <li key={type}>{type}</li>
          ))}
        </ul>

        <h2>Basic Marker Plan</h2>
        <p>
          <strong>Celebration Offer: $199 → $99 / year</strong>
        </p>
        <ul>
          <li>Visible on the LinkEase map</li>
          <li>Business information + link to your website</li>
          <li>5 photos upload</li>
          <li>Own login to edit your listing anytime</li>
          <li>Coupon codes, posts &amp; updates</li>
        </ul>
        <p>
          <a
            href={STRIPE_PARTNER_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Join as a Partner
          </a>
        </p>

        <h2>Download LinkEase</h2>
        <AppStoreButtons />
      </main>
    </PageShell>
  );
}
