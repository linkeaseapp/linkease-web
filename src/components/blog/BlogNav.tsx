import Link from "next/link";
import { DownloadNavButton } from "@/components/DownloadNavButton";
import { NAV_LINKS } from "@/lib/constants";

export default function BlogNav() {
  return (
    <div className="leblog-nav-wrap">
      <header className="leblog-nav-header">
        <nav className="leblog-nav" aria-label="LinkEase blog navigation">
          <Link
            className="leblog-nav-logo"
            href="/"
            aria-label="LinkEase Home"
          >
            <img
              src="/images/logos/LinkEase_darkv1_small.png"
              alt="LinkEase"
            />
          </Link>

          <input
            className="leblog-nav-toggle"
            type="checkbox"
            id="leblog-nav-toggle"
            aria-label="Toggle navigation"
          />

          <label
            className="leblog-nav-burger"
            htmlFor="leblog-nav-toggle"
            aria-label="Open menu"
          >
            <span />
            <span />
            <span />
          </label>

          <div className="leblog-nav-panel">
            <ul className="leblog-nav-menu">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>

            <DownloadNavButton className="leblog-nav-cta">
              <span>Download</span>
            </DownloadNavButton>
          </div>
        </nav>
      </header>
    </div>
  );
}
