
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";
import { urlFor } from "@/lib/sanity/image";
import WorkPageCTA from "./WorkPageCTA";
import "./WorkPage.css";

export type WorkProject = {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  coverImage: {
    _type: "image";
    asset: {
      _ref: string;
      _type: "reference";
    };
  };
  role?: string;
  stack?: string[];
  type?: string;
  industry?: string;
};

const filters = [
  { label: "All projects", value: "all" },
  { label: "Websites", value: "website" },
  { label: "Web applications", value: "web-application" },
  { label: "Mobile apps", value: "mobile-application" },
  { label: "SaaS", value: "saas" },
  { label: "E-commerce", value: "ecommerce" },
];

const categoryLabels: Record<string, string> = {
  website: "Website",
  "web-application": "Web Application",
  "mobile-application": "Mobile Application",
  saas: "SaaS",
  ecommerce: "E-commerce",
  other: "Digital Project",
};

type WorkPageClientProps = {
  projects: WorkProject[];
};

export default function WorkPageClient({
  projects,
}: WorkPageClientProps) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") {
      return projects;
    }

    return projects.filter(
      (project) => project.type === activeFilter
    );
  }, [projects, activeFilter]);

  return (
    <main className="work-page">

      {/* HERO */}
      <section className="work-hero">
        <div className="work-hero-grid" />

        <div className="work-hero-inner">

          <div className="work-hero-eyebrow">
            <span>02 // PORTFOLIO</span>
            <i />
            <span>INDEPENDENT WORK & COLLABORATIONS</span>
          </div>

          <div className="work-hero-title-wrap">
            <div className="work-hero-background-word">
              PROJECTS
            </div>

            <h1 className="work-hero-title">
              <span className="work-title-solid">
                SELECTED
                <ArrowUpRight
                  className="work-title-spark"
                  aria-hidden="true"
                />
              </span>

              <span className="work-title-outline">
                WORK<span className="work-title-dot">.</span>
              </span>
            </h1>
          </div>

          <div className="work-hero-bottom">

            <div className="work-hero-intro">
              <span className="work-hero-accent-line" />

              <h2>
                Digital experiences.
                <br />
                Built with purpose.
              </h2>

              <p>
                A collection of websites, digital products and
                applications designed and developed to solve
                real problems and create meaningful experiences.
                Every project is an opportunity to make something
                thoughtful, useful and lasting.
              </p>

              <a
                href="#work-projects"
                className="work-hero-explore"
              >
                EXPLORE SELECTED WORK
                <ArrowDown size={15} />
              </a>
            </div>

            <div className="work-hero-side">

              <div className="work-hero-stats">
                <div className="work-stat-item">
                  <strong>
                    {projects.length.toString().padStart(2, "0")}
                  </strong>
                  <span>PROJECTS</span>
                </div>

                <div className="work-stat-item">
                  <strong>2+</strong>
                  <span>CLIENTS SERVED</span>
                </div>

                <div className="work-stat-item">
                  <strong>1+</strong>
                  <span>YEARS OF SHIPPING</span>
                </div>
              </div>

              <div className="work-hero-status">
                <span className="work-status-dot" />
                <span>OPEN TO MEANINGFUL COLLABORATIONS</span>
                <span className="work-status-location">
                  INDIA · WORLDWIDE
                </span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* PROJECT LISTING */}
      <section
        className="work-listing"
        id="work-projects"
      >
        <div className="work-listing-header">
          <div>
            <span className="work-listing-label">
              THE COLLECTION
            </span>

            <h2>
              Selected <span>projects.</span>
            </h2>
          </div>

          <span className="work-listing-note">
            EXPLORE THE WORK
          </span>
        </div>

        {/* FILTERS */}
        <div
          className="work-filters"
          aria-label="Filter projects"
        >
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={`work-filter ${
                activeFilter === filter.value ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.value)}
              aria-pressed={activeFilter === filter.value}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        {filteredProjects.length > 0 ? (
          <div className="work-grid">
            {filteredProjects.map((project, index) => {
              const category =
                categoryLabels[project.type || ""] ||
                "Digital Project";

              const imageUrl = project.coverImage
                ? urlFor(project.coverImage)
                    .width(1400)
                    .auto("format")
                    .url()
                : "";

              return (
                <article
                  key={project._id}
                  className="work-card"
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="work-card-link"
                    aria-label={`View ${project.title} project`}
                  >
                    <div className="work-card-image">
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={`${project.title} project preview`}
                          fill
                          unoptimized
                          priority={index < 2}
                          sizes="(max-width: 650px) 90vw, 50vw"
                        />
                      ) : (
                        <div className="work-image-placeholder" />
                      )}

                      <div className="work-card-gradient" />

                      <div className="work-card-overlay">
                        <span className="work-card-category">
                          {category}
                        </span>

                        <h3>{project.title}</h3>

                        <p>{project.shortDescription}</p>
                      </div>

                      <span className="work-image-arrow">
                        <ArrowUpRight size={21} />
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="work-empty">
            <span className="work-empty-number">00</span>

            <h2>No projects found.</h2>

            <p>
              There are no projects in this category yet.
              Try exploring another category.
            </p>

            <button
              type="button"
              onClick={() => setActiveFilter("all")}
            >
              View all projects
              <ArrowUpRight size={16} />
            </button>
          </div>
        )}
      </section>

      {/* FINAL CTA */}
      <WorkPageCTA />

    </main>
  );
}
