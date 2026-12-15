
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Terminal,
} from "lucide-react";

import "./not-found.css";

export const metadata: Metadata = {
  title: "Page Not Found | Srivatsa Bhat",
  description:
    "The page you're looking for could not be found. Return to Srivatsa Bhat's portfolio to explore projects, expertise and contact information.",

  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="nf-grid" />

      <nav className="nf-nav" aria-label="404 page navigation">
        <Link href="/" className="nf-logo" aria-label="Srivatsa Bhat homepage">
          SB<span>.</span>
        </Link>

        <span className="nf-status">
          <i />
          SYSTEM OPERATIONAL
        </span>

        <span className="nf-code">ERROR / 404</span>
      </nav>

      <section className="nf-content">
        <div className="nf-left">
          <span className="nf-eyebrow">
            WELL, THIS IS AWKWARD.
          </span>

          <h1 aria-label="404 Page not found">
            4<span className="nf-zero">0</span>4
            <span className="nf-dot">.</span>
          </h1>

          <div className="nf-message">
            <h2>
              This page has
              <br />
              <span>left the chat.</span>
            </h2>

            <p>
              We looked everywhere. Checked the frontend,
              backend and even asked the database.
              No luck. This page simply doesn't exist.
            </p>
          </div>

          <Link href="/" className="nf-home-button">
            <ArrowLeft size={17} />
            Take me home
            <ArrowUpRight
              className="nf-button-arrow"
              size={16}
            />
          </Link>

          <span className="nf-small-note">
            DON'T WORRY. YOUR CODE IS SAFE. PROBABLY.
          </span>
        </div>

        <div className="nf-right">
          <div className="nf-orbit" aria-hidden="true">
            <div className="nf-orbit-ring ring-a" />
            <div className="nf-orbit-ring ring-b" />
            <div className="nf-orbit-ring ring-c" />

            <div className="nf-orbit-center">
              <span>?</span>
            </div>

            <span className="nf-orbit-dot dot-a" />
            <span className="nf-orbit-dot dot-b" />
            <span className="nf-orbit-dot dot-c" />

            <span className="nf-orbit-label label-a">
              LOST IN SPACE
            </span>

            <span className="nf-orbit-label label-b">
              PAGE NOT FOUND
            </span>
          </div>

          <div className="nf-terminal">
            <div className="nf-terminal-top">
              <div className="nf-terminal-dots">
                <i />
                <i />
                <i />
              </div>

              <span>
                <Terminal size={13} />
                developer-console
              </span>

              <span className="nf-terminal-status">LIVE</span>
            </div>

            <div className="nf-terminal-body">
              <p>
                <span className="nf-prompt">
                  visitor@portfolio:~$
                </span>
                {" "}locate requested-page
              </p>

              <p className="nf-error">
                ERROR: Page not found.
              </p>

              <p className="nf-muted">
                Searching frontend...
              </p>

              <p className="nf-success">
                ✓ Frontend searched. Nothing.
              </p>

              <p className="nf-muted">
                Searching backend...
              </p>

              <p className="nf-success">
                ✓ Backend searched. Also nothing.
              </p>

              <p className="nf-muted">
                Asking developer...
              </p>

              <p className="nf-error">
                ✕ Developer is pretending to work.
              </p>

              <p className="nf-prompt nf-last-line">
                visitor@portfolio:~$ <span className="nf-cursor" />
              </p>
            </div>
          </div>

          <span className="nf-floating-code code-a" aria-hidden="true">
            {"{ }"}
          </span>

          <span className="nf-floating-code code-b" aria-hidden="true">
            {"</>"}
          </span>

          <span className="nf-floating-code code-c" aria-hidden="true">
            {"404!"}
          </span>
        </div>
      </section>

      <footer className="nf-footer">
        <span>SRIVATSA J BHAT © 2026</span>
        <span>BUILT WITH CODE. LOST WITHOUT IT.</span>
        <Link href="/">BACK TO REALITY ↗</Link>
      </footer>
    </main>
  );
}
