
"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { urlFor } from "@/lib/sanity/image";
import SanityImage from "@/components/ui/SanityImage";
import type { Project } from "./SelectedWork";
import "./SelectedWork.css";

gsap.registerPlugin(ScrollTrigger);

const NAVBAR_HEIGHT = 82;

// Keep in sync with the fallback media query in SelectedWork.css.
const STACK_MEDIA =
  "(prefers-reduced-motion: no-preference) and (min-height: 560px)";

export default function SelectedWorkStack({
  projects,
}: {
  projects: Project[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  // Layout effect, not useEffect: ScrollTrigger's pin moves the stage into a
  // spacer element, and that must be undone before React removes it.
  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section || projects.length === 0) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      ".stack-project-card",
      section
    );

    const stage = section.querySelector<HTMLElement>(".stack-stage");

    if (!stage || cards.length <= 1) return;

    const mm = gsap.matchMedia(section);

    // Otherwise SelectedWork.css lists the cards one after another.
    mm.add(STACK_MEDIA, () => {
      gsap.set(cards[0], {
        xPercent: 0,
        rotation: 0,
        scale: 1,
        y: 0,
        zIndex: 1,
      });

      cards.slice(1).forEach((card, index) => {
        gsap.set(card, {
          xPercent: -125,
          rotation: -4,
          scale: 1,
          y: 0,
          zIndex: index + 2,
        });
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          // Centre the stage in the space below the fixed navbar.
          start: () => {
            const free =
              window.innerHeight - NAVBAR_HEIGHT - stage.offsetHeight;

            return `top ${NAVBAR_HEIGHT + Math.max(free / 2, 0)}px`;
          },
          end: `+=${(cards.length - 1) * 100}%`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.slice(1).forEach((card, index) => {
        const previousCards = cards.slice(0, index + 1);

        timeline.to(
          previousCards,
          {
            scale: 0.94 - index * 0.012,
            y: (index + 1) * 13,
            rotation: (index % 2 === 0 ? 1 : -1) * 2,
            duration: 0.65,
            ease: "power2.inOut",
          },
          index
        );

        timeline.to(
          card,
          {
            xPercent: 0,
            rotation: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          index + 0.1
        );
      });

      // Off-screen cards can still receive keyboard focus: scroll to them.
      const handleFocus = (event: FocusEvent) => {
        const target = event.target as HTMLElement;
        const index = cards.findIndex((card) => card.contains(target));
        const trigger = timeline.scrollTrigger;

        if (index < 0 || !trigger || !target.matches(":focus-visible")) return;

        // Card n settles 0.95s after its step starts at n - 1.
        const progress =
          index === 0 ? 0 : (index - 0.05) / timeline.duration();

        window.scrollTo(
          0,
          trigger.start + (trigger.end - trigger.start) * progress
        );
      };

      stage.addEventListener("focusin", handleFocus);

      return () => stage.removeEventListener("focusin", handleFocus);
    });

    return () => mm.revert();
  }, [projects.length]);

  return (
    <section
      ref={sectionRef}
      className="selected-work section-light"
      id="work"
    >
      <div className="stack-container">

        <header className="stack-heading">
          <div>
            <span className="stack-eyebrow">
              02 / SELECTED WORK
            </span>

            <h2>
              Selected <span>work.</span>
            </h2>
          </div>

          <p>
            A collection of ideas transformed into
            meaningful digital experiences.
          </p>
        </header>

        {projects.length > 0 ? (
          <>
            <div className="stack-stage">
              {projects.map((project, index) => (
                <article
                  className="stack-project-card"
                  key={project._id}
                >
                  <div className="stack-project-image">
                    {project.coverImage && (
                      <SanityImage
                        src={urlFor(project.coverImage)
                          .width(1800)
                          .height(1200)
                          .fit("min")
                          .auto("format")
                          .url()}
                        alt={project.title}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 600px) 140vw, (max-width: 900px) 100vw, 88vw"
                      />
                    )}

                    <div className="stack-image-overlay" />

                    <span className="stack-project-index">
                      0{index + 1} / 0{projects.length}
                    </span>

                    <div className="stack-project-info">
                      <div className="stack-project-meta">
                        <span>{project.type?.replaceAll("-", " ")}</span>
                        <span>{project.industry?.replaceAll("-", " ")}</span>
                      </div>

                      <h3>{project.title}</h3>

                      <p>{project.shortDescription}</p>

                      <div className="stack-project-bottom">
                        <div className="stack-technologies">
                          {project.stack?.slice(0, 4).map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>

                        <Link
                          href={`/work/${project.slug}`}
                          className="stack-view-project"
                        >
                          View project <span>↗</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="stack-scroll-hint">
              <span className="stack-scroll-line" />
              SCROLL TO EXPLORE PROJECTS
              <span className="stack-scroll-line" />
            </div>
          </>
        ) : (
          <div className="stack-empty">
            <span>01 — SELECTED PROJECTS</span>
            <h3>The next story is being built.</h3>
            <p>
              Publish a featured project in Sanity to see it here.
            </p>
          </div>
        )}

        <footer className="stack-footer">
          <span>THOUGHTFULLY BUILT. PURPOSEFULLY DESIGNED.</span>

          <Link href="/work">
            Explore all projects <span>↗</span>
          </Link>
        </footer>

      </div>
    </section>
  );
}
