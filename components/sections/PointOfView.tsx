
"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./PointOfView.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function PointOfView() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const digitalRef = useRef<HTMLSpanElement>(null);
  const masteryRef = useRef<HTMLSpanElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const elements = [
        digitalRef.current,
        masteryRef.current,
        underlineRef.current,
      ].filter((element): element is HTMLElement => element !== null);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(elements, { backgroundSize: "100% 100%" });
        return;
      }

      gsap.set(elements, {
        backgroundSize: "0% 100%",
      });

      gsap.to(elements, {
        backgroundSize: "100% 100%",
        ease: "none",
        scrollTrigger: {
          trigger: headlineRef.current,
          start: "top 80%",
          end: "bottom 30%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      ScrollTrigger.refresh();
    },
    { scope: sectionRef }
  );

  return (
    <section className="point-of-view" ref={sectionRef}>
      <span className="pov-bg-number" aria-hidden="true">
        01
      </span>

      <div className="pov-inner">
        <header className="pov-header">
          <span className="pov-index">01</span>
          <span className="pov-label">POINT OF VIEW</span>
          <span className="pov-header-line" />
        </header>

        <div className="pov-main">
          <div className="pov-headline-area">
            <p className="pov-eyebrow">
              ENGINEERING IDEAS INTO REALITY
            </p>

            <h2 className="pov-headline" ref={headlineRef}>
              <span
                className="pov-fill-word pov-digital"
                ref={digitalRef}
              >
                DIGITAL
              </span>

              <span
                className="pov-fill-word pov-mastery"
                ref={masteryRef}
              >
                MASTERY
              </span>

              <span className="pov-accent-dot" />
            </h2>

            <div className="pov-underline">
              <span
                className="pov-underline-fill"
                ref={underlineRef}
              />
            </div>
          </div>

          <div className="pov-side-statement">
            Building thoughtful
            <br />
            digital experiences
            <br />
            through code and creativity.
          </div>
        </div>

        <div className="pov-divider" />

        <div className="pov-description-row">
          <p className="pov-description">
            I turn ideas into meaningful digital products — combining
            engineering, design and a deep understanding of the problems
            worth solving.
          </p>

          <a href="#about" className="pov-about-link">
            About me <span>↗</span>
          </a>
        </div>

        <div className="pov-pillars">
          <article className="pov-pillar">
            <span className="pov-pillar-number">01</span>
            <h3>Creative engineering</h3>
            <p>
              Building digital experiences with purpose and precision.
            </p>
          </article>

          <article className="pov-pillar">
            <span className="pov-pillar-number">02</span>
            <h3>Product thinking</h3>
            <p>
              Understanding the problem before creating the solution.
            </p>
          </article>

          <article className="pov-pillar">
            <span className="pov-pillar-number">03</span>
            <h3>Thoughtful execution</h3>
            <p>
              Turning ambitious ideas into practical digital products.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
