
import Link from "next/link";
import "./Footer.css";

const footerLinks = [
  { label: "Work", href: "/work" },
  { label: "Expertise", href: "/expertise" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-message">
            <div className="footer-eyebrow">
              <span className="footer-status-dot" />
              LET&apos;S CREATE SOMETHING MEANINGFUL
            </div>

            <h2>
              Let&apos;s build
              <br />
              something <span>remarkable.</span>
            </h2>

            <Link href="/#contact" className="footer-cta">
              Start a project <span>↗</span>
            </Link>
          </div>

          <div className="footer-information">
            <div className="footer-column">
              <h3>EXPLORE</h3>
              <nav aria-label="Footer">
                {footerLinks.map((link) => (
                  <Link key={link.label} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="footer-column">
              <h3>CONNECT</h3>
              <div className="footer-connect">
                <a href="mailto:hello@srivatsajbhat.me">
                  hello@srivatsajbhat.me
                </a>
                <a href="https://www.linkedin.com/in/srivatsajbhat" target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
                <a href="https://github.com/Srivatsajbhat" target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <div className="footer-legal">
            <p>© {new Date().getFullYear()} Srivatsa Bhat.</p>
            <p>Designed & built with intention.</p>
          </div>

          <a href="#top" className="footer-back-top">
            BACK TO TOP ↑
          </a>
        </div>

        <div className="footer-wordmark" aria-label="Srivatsa">
          SRIVATSA<span>.</span>
        </div>
      </div>
    </footer>
  );
}
