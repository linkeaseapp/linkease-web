import Link from "next/link";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="le-site-footer">
      <div className="le-container">
        <div className="le-footer-grid">
          <div className="le-footer-brand">
            <Link href="/" aria-label="LinkEase Home">
              <img
                src="/images/logos/LinkEase_lightv1_small.png"
                alt="LinkEase"
              />
            </Link>
            <p>
              Explore. Meet. Discover. Connecting with other families has never
              been easier.
            </p>

            <div className="le-footer-social author-social" aria-label="LinkEase social links">
              <a
                href="https://www.instagram.com/linkease.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.86s0 3.6-.07 4.86c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.86.07s-3.6 0-4.86-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.86c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38a3.7 3.7 0 0 1 1.38-.9c.42-.16 1.06-.36 2.23-.41C8.46 2.2 8.85 2.2 12 2.2Zm0 1.8c-3.15 0-3.52 0-4.76.07-.9.04-1.38.19-1.7.32-.43.16-.73.36-1.05.68-.32.32-.52.62-.68 1.05-.13.32-.28.8-.32 1.7C3.42 8.48 3.4 8.85 3.4 12s0 3.52.07 4.76c.04.9.19 1.38.32 1.7.16.43.36.73.68 1.05.32.32.62.52 1.05.68.32.13.8.28 1.7.32 1.24.07 1.61.07 4.76.07s3.52 0 4.76-.07c.9-.04 1.38-.19 1.7-.32.43-.16.73-.36 1.05-.68.32-.32.52-.62.68-1.05.13-.32.28-.8.32-1.7.07-1.24.07-1.61.07-4.76s0-3.52-.07-4.76c-.04-.9-.19-1.38-.32-1.7a2.8 2.8 0 0 0-.68-1.05 2.8 2.8 0 0 0-1.05-.68c-.32-.13-.8-.28-1.7-.32C15.52 4 15.15 4 12 4Zm0 3.06A4.94 4.94 0 1 1 7.06 12 4.94 4.94 0 0 1 12 7.06Zm0 8.14A3.2 3.2 0 1 0 8.8 12 3.2 3.2 0 0 0 12 15.2Zm6.3-8.34a1.15 1.15 0 1 1-1.15-1.15 1.15 1.15 0 0 1 1.15 1.15Z" />
                </svg>
              </a>
              <a href="mailto:mail@linkease.app" aria-label="Email">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.4 2 7.6 5.3L19.6 7H4.4ZM20 8.9l-7.4 5.2a1 1 0 0 1-1.2 0L4 8.9V17h16V8.9Z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@linkease.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16.6 5.82a4.28 4.28 0 0 1-1.03-2.82h-3.1v11.5a2.35 2.35 0 1 1-1.86-2.3V9.03a5.46 5.46 0 1 0 4.96 5.44V9.01a7.36 7.36 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.27-1.48Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h6 className="le-footer-title">Resources</h6>
            <ul className="le-footer-list">
              <li>
                <Link href="/safety/">Safety</Link>
              </li>
              <li>
                <Link href="/faq/">FAQ</Link>
              </li>
              <li>
                <Link href="/blog/">Blog</Link>
              </li>
            </ul>
          </div>

          <div>
            <h6 className="le-footer-title">Legal</h6>
            <ul className="le-footer-list">
              <li>
                <Link href="/terms-of-use-eula/">Terms of Use / EULA</Link>
              </li>
              <li>
                <Link href="/privacy-policy/">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/cookie-policy/">Cookie Policy</Link>
              </li>
            </ul>
          </div>

          <div className="le-footer-download">
            <h6 className="le-footer-title">Download</h6>
            <div className="le-home-store-row">
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/images/store/google-play.png"
                  alt="Available on Google Play"
                />
              </a>
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                <img
                  src="/images/store/app-store.png"
                  alt="Download on App Store"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="le-footer-bottom">
          <p>Copyright © {new Date().getFullYear()} LinkEase</p>
          <p>
            Made for traveling families, worldschoolers and digital nomad
            families.
          </p>
        </div>
      </div>
    </footer>
  );
}
