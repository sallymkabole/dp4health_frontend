import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="dp-footer">
      <div className="dp-footer-gradient" />
      <div className="dp-footer-inner">
        <div className="dp-footer-grid">
          <div>
            <div className="dp-footer-brand">
              <div className="dp-footer-logo">dp</div>
              <div>
                <div className="dp-footer-name">dp4health</div>
                <div className="dp-footer-tagline">Digital Platform for Health</div>
              </div>
            </div>
            <p className="dp-footer-desc">
              An NLP-powered health and nutrition platform connecting communities in South Africa, Rwanda, and Kenya with trusted dietary guidance in their local languages.
            </p>
          </div>

          <div>
            <div className="dp-footer-nav-title">Navigate</div>
            <nav className="dp-footer-nav" aria-label="Footer navigation">
              <Link href="/about">
                <span className="dp-footer-dot" />
                About
              </Link>
              <Link href="/health-assistant">
                <span className="dp-footer-dot" />
                Health Assistant
              </Link>
              <Link href="/resources">
                <span className="dp-footer-dot" />
                Resources
              </Link>
            </nav>
          </div>

          <div>
            <div className="dp-footer-nav-title">Contact</div>
            <div className="dp-footer-contact-row">
              <div className="dp-footer-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <polyline points="2,4 12,13 22,4" />
                </svg>
              </div>
              <div>
                <div className="dp-footer-contact-label">Email</div>
                <a className="dp-footer-contact-val" href="mailto:info@dp4health.org">
                  info@dp4health.org
                </a>
              </div>
            </div>
            <div className="dp-footer-contact-row">
              <div className="dp-footer-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.81-.81a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 17z" />
                </svg>
              </div>
              <div>
                <div className="dp-footer-contact-label">Phone</div>
                <span className="dp-footer-contact-val">+250 900 000 000</span>
              </div>
            </div>
          </div>
        </div>

        <div className="dp-footer-copy">© 2026 dp4health.</div>
      </div>
    </footer>
  );
}
