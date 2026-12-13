
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { urlFor } from "@/lib/sanity/image";
import type { Project } from "./SelectedWork";
import "./SelectedWork.css";

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWorkParallax({
  projects,
}: {
  projects: Project[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
        const image = card.querySelector(".work-card-image img");

        gsap.fromTo(
          card,
          { y: 55, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );

        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -10, scale: 1.12 },
            {
              yPercent: 10,
              scale: 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [projects.length]);

  return (
    <section
      ref={sectionRef}
      className="selected-work section-light"
      id="work"
    >
      <div className="work-container">

        <div className="work-heading">
          <div>
            <span className="work-eyebrow">02 / SELECTED WORK</span>
            <h2>
              Selected
              <br />
              <span>work.</span>
            </h2>
          </div>

          <p>
            A collection of digital experiences, products
            and solutions built with purpose.
          </p>
        </div>

        {projects.length > 0 ? (
          <div className="work-grid">
            {projects.map((project, index) => (
              <Link
                href={`/work/${project.slug}`}
                className="work-card"
                key={project._id}
              >
                <div className="work-card-image">
                  {project.coverImage && (
                    <Image
                      src={urlFor(project.coverImage)
                        .width(1400)
                        .height(1000)
                        .fit("crop")
                        .url()}
                      alt={project.title}
                      fill
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />
                  )}

                  <span className="work-card-number">
                    0{index + 1}
                  </span>

                  <span className="work-card-arrow">↗</span>
                </div>

                <div className="work-card-content">
                  <div className="work-card-meta">
                    <span>
                      {project.type?.replaceAll("-", " ")}
                    </span>
                    <span>
                      {project.industry?.replaceAll("-", " ")}
                    </span>
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.shortDescription}</p>

                  <div className="work-card-stack">
                    {project.stack?.slice(0, 4).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="work-empty">
            <span>01 — SELECTED PROJECTS</span>
            <h3>The next story is being built.</h3>
            <p>
              Selected projects will appear here once published
              and marked as featured.
            </p>
          </div>
        )}

        <div className="work-footer">
          <span>MORE IDEAS. MORE EXPERIENCES.</span>

          <Link href="/work" className="work-all-link">
            Explore all projects <span>↗</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
