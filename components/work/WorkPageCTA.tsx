
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./WorkPageCTA.css";

export default function WorkPageCTA() {
  return (
    <section className="work-cta">
      <div className="work-cta-panel">
        <div className="work-cta-content">
          <span className="work-cta-eyebrow">
            <span className="work-cta-dot" />
            HAVE SOMETHING IN MIND?
          </span>

          <h2>
            Got an idea?
            <br />
            <span>Let&apos;s make it real.</span>
          </h2>

          <p>
            From a fresh website to a complete digital product,
            let&apos;s turn your next big idea into something people
            can actually use.
          </p>

          <Link href="/#contact" className="work-cta-button">
            Start a conversation
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="work-cta-visual" aria-hidden="true">
          <div className="cta-orbit orbit-one" />
          <div className="cta-orbit orbit-two" />
          <div className="cta-orbit orbit-three" />

          <div className="cta-core">
            <span>SB</span>
          </div>

          <span className="cta-orbit-dot dot-one" />
          <span className="cta-orbit-dot dot-two" />
          <span className="cta-orbit-dot dot-three" />

          <span className="cta-visual-caption">
            IDEAS INTO INTERFACES
          </span>
        </div>

        <span className="work-cta-index">LET&apos;S BUILD / 01</span>
      </div>
    </section>
  );
}
