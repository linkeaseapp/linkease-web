import Link from "next/link";
import { DownloadNavButton } from "@/components/DownloadNavButton";
import { NAV_LINKS } from "@/lib/constants";

type Props = {
  toggleId?: string;
  ctaHref?: string;
};

export function SiteHeader({
  toggleId = "le-nav-toggle",
  ctaHref,
}: Props) {
  const isAnchor = ctaHref?.startsWith("#");

  return (
    <header className="le-site-header">
      <nav className="le-site-nav le-site-nav-compact" aria-label="Main navigation">
        <Link
          className="le-site-logo le-site-logo-dark"
          href="/"
          aria-label="LinkEase Home"
        >
          <img src="/images/logos/LinkEase_darkv1_small.png" alt="LinkEase" />
        </Link>

        <input
          className="le-nav-toggle"
          type="checkbox"
          id={toggleId}
          aria-label="Toggle navigation"
        />
        <label
          className="le-nav-burger"
          htmlFor={toggleId}
          aria-label="Open menu"
        >
          <span />
          <span />
          <span />
        </label>

        <div className="le-site-nav-panel">
          <ul className="le-site-menu">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          {isAnchor ? (
            <a className="le-site-nav-cta" href={ctaHref}>
              Download
            </a>
          ) : (
            <DownloadNavButton className="le-site-nav-cta" />
          )}
        </div>
      </nav>
    </header>
  );
}
