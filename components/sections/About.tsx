
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layers3,
  Box,
} from "lucide-react";

import "./About.css";

const capabilities = [
  {
    number: "01",
    title: "DESIGN",
    description: "Clear, user-focused interfaces that feel simple and work better.",
    icon: Layers3,
  },
  {
    number: "02",
    title: "DEVELOPMENT",
    description: "Reliable, scalable and maintainable web and mobile applications.",
    icon: Code2,
  },
  {
    number: "03",
    title: "PRODUCTION",
    description: "Deployment, hosting and ongoing improvements for real-world use.",
    icon: Box,
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-grid-background" aria-hidden="true" />

      <div className="about-container">
        {/* Top Header */}
        <header className="about-topbar">
          <span className="about-top-label">ABOUT / 01</span>

          <span className="about-top-line" />

          <span className="about-top-roles">
            ENGINEER / DESIGNER / PRODUCT BUILDER
          </span>

          <span className="about-top-count">01/04</span>
        </header>

        {/* Main Content */}
        <div className="about-main">
          <div className="about-copy">
            <span className="about-mobile-label">A LITTLE INTRODUCTION</span>

            <h2 className="about-heading">
              A little about me<span>.</span>
            </h2>

            <h3 className="about-subheading">
              Turning ideas into digital products
              <br className="about-desktop-break" />
              that solve real problems.
            </h3>

            <div className="about-description">
              <p>
                I’m Srivatsa J Bhat — an engineer, designer and product
                builder who loves creating useful, reliable and thoughtful
                digital experiences.
              </p>

              <p>
                I work across the full product journey — from understanding
                the problem and designing the experience to writing scalable
                code, setting up infrastructure and getting it into the
                hands of real users.
              </p>

              <p>
                I’m especially interested in building products for everyday
                people, local businesses and real-world needs.
              </p>
            </div>

            <div className="about-signature-line">
              <span />
              <strong>Understand. Design. Build. Ship.</strong>
            </div>
          </div>

          {/* Portrait Composition */}
          <div className="about-visual">
            <span className="about-journey-text" aria-hidden="true">
              JOURNEY
            </span>

            <div className="about-orange-shape" aria-hidden="true">
              <span className="about-contour contour-one" />
              <span className="about-contour contour-two" />
              <span className="about-contour contour-three" />
            </div>

            <div className="about-portrait">
              <Image
                src="/images/srivatsa.webp"
                alt="Srivatsa J Bhat"
                fill
                priority
                sizes="(max-width: 650px) 90vw, (max-width: 1000px) 60vw, 48vw"
                className="about-portrait-image"
              />
            </div>

            <div className="about-signature">
              Srivatsa J Bhat
              <span />
            </div>

            <div className="about-role-list">
              <div className="about-role">
                <Code2 />
                <span>Engineer</span>
              </div>

              <div className="about-role">
                <Layers3 />
                <span>Designer</span>
              </div>

              <div className="about-role">
                <Box />
                <span>Builder</span>
              </div>
            </div>
          </div>
        </div>

        {/* Capabilities Panel */}
        <div className="about-capabilities">
          <div className="about-capabilities-heading">
            <span>HOW I CAN HELP</span>
            <span className="about-capabilities-line" />
          </div>

          <div className="about-capabilities-content">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="about-capability"
                  key={item.number}
                >
                  <span className="about-capability-number">
                    {item.number}
                  </span>

                  <div className="about-capability-title">
                    <Icon />
                    <h3>{item.title}</h3>
                  </div>

                  <p>{item.description}</p>
                </article>
              );
            })}

            <a href="#contact" className="about-contact-link">
              Find your starting point
              <ArrowRight />
            </a>
          </div>
        </div>

        <div className="about-bottom-note">
          <span>BUILT WITH CURIOSITY.</span>
          <a href="#contact">
            LET’S CREATE SOMETHING <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
