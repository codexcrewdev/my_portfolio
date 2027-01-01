
"use client";

import Image from "next/image";
import Link from "next/link";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero-section section-light" id="hero">
      <div className="hero-grid" aria-hidden="true" />


      <div className="hero-main">
        <div className="hero-big-word" aria-hidden="true">
          BUILDER<span>.</span>
        </div>

        <div className="hero-left-label">
          <span className="hero-label-line" />
          <p>WEB</p>
          <p>PRODUCTS</p>
          <p>EXPERIENCES</p>
          <p>& BEYOND</p>
        </div>

        <div className="hero-portrait">
          <div className="hero-portrait-backdrop" />

          <Image
            src="/images/srivatsa.webp"
            alt="Srivatsa Bhat"
            fill
            priority
            sizes="(max-width: 700px) 95vw, 52vw"
            className="hero-portrait-image"
          />

        </div>

        <div className="hero-right-label">
          <span className="hero-label-line" />
          <p>THINK</p>
          <p>CREATE</p>
          <p>BUILD</p>
          <p>EVOLVE</p>
        </div>

        <div className="hero-intro">
          <span className="hero-eyebrow">
            HELLO, I&apos;M SRIVATSA BHAT <i />
            DEVELOPER & PRODUCT BUILDER
          </span>

          <h1>
            I build digital products that turn ideas into <span>reality.</span>
          </h1>

          <p>
            I bring engineering and creativity together to build
            websites, applications and meaningful digital experiences.
          </p>

          <div className="hero-actions">
            <Link href="/work" className="hero-primary-button">
              View selected work <span>↗</span>
            </Link>

            <Link href="/#contact" className="hero-secondary-link">
              Discuss a project
            </Link>
          </div>
        </div>

        <div className="hero-info-panel">
          <div className="hero-info-grid">
            <div>
              <strong>WEB</strong>
              <span>Development</span>
            </div>
            <div>
              <strong>UI</strong>
              <span>Experiences</span>
            </div>
            <div>
              <strong>BUILD</strong>
              <span>Digital products</span>
            </div>
          </div>

          <div className="hero-availability">
            <span className="hero-availability-dot" />
            Open to selected opportunities
          </div>
        </div>
      </div>

      <div className="hero-bottomline">
        <span>CURIOUS BY NATURE. BUILDER BY CHOICE.</span>
        <a href="#about">SCROLL TO EXPLORE ↓</a>
        <span>BASED IN INDIA · WORKING WORLDWIDE</span>
      </div>
    </section>
  );
}
