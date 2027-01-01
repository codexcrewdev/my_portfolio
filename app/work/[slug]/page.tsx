
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { notFound } from "next/navigation";
import { client } from "@/lib/sanity/client";
import { urlFor } from "@/lib/sanity/image";
import SanityImage from "@/components/ui/SanityImage";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, sharedOpenGraph } from "@/lib/seo";
import "./ProjectDetail.css";

type Project = {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  coverImage?: {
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
  highlights?: string[];
  deliverables?: string[];
  challenge?: string;
  approach?: string;
  result?: string;
  liveUrl?: string;
};

const PROJECT_QUERY = `
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    coverImage,
    role,
    stack,
    type,
    industry,
    highlights,
    deliverables,
    challenge,
    approach,
    result,
    liveUrl
  }
`;

async function getProject(slug: string): Promise<Project | null> {
  return client.fetch<Project | null>(
    PROJECT_QUERY,
    { slug },
    { next: { revalidate: 60 } }
  );
}

// Prebuild known projects; new slugs are rendered on first visit, then cached.
export async function generateStaticParams() {
  return client.fetch<{ slug: string }[]>(
    `*[_type == "project" && defined(slug.current)] {
      "slug": slug.current
    }`
  );
}

const categoryLabels: Record<string, string> = {
  website: "Website",
  "web-application": "Web Application",
  "mobile-application": "Mobile Application",
  saas: "SaaS Product",
  ecommerce: "E-commerce",
  other: "Digital Project",
};

function getShareImageUrl(coverImage: NonNullable<Project["coverImage"]>) {
  return urlFor(coverImage)
    .width(1200)
    .height(630)
    .fit("crop")
    .format("jpg")
    .url();
}

function formatLabel(value?: string) {
  if (!value) return "Digital";

  return value
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const url = `/work/${project.slug}`;
  const title = `${project.title} | Srivatsa Bhat`;
  const description = project.shortDescription;
  const images = project.coverImage
    ? [
        {
          url: getShareImageUrl(project.coverImage),
          width: 1200,
          height: 630,
          alt: `${project.title} project preview`,
        },
      ]
    : sharedOpenGraph.images;

  return {
    title: project.title,
    description,
    alternates: { canonical: url },
    openGraph: { ...sharedOpenGraph, title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const category =
    categoryLabels[project.type || ""] || "Digital Project";

  const imageUrl = project.coverImage
    ? urlFor(project.coverImage)
        .width(2400)
        .auto("format")
        .url()
    : null;

  const projectUrl = `${SITE_URL}/work/${project.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${projectUrl}#project`,
        url: projectUrl,
        name: project.title,
        description: project.shortDescription,
        image: project.coverImage
          ? getShareImageUrl(project.coverImage)
          : undefined,
        creator: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Srivatsa Bhat",
          url: SITE_URL,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${SITE_URL}/work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
    ],
  };

  const storyItems = [
    {
      number: "01",
      title: "Challenge",
      description: project.challenge,
    },
    {
      number: "02",
      title: "Approach",
      description: project.approach,
    },
    {
      number: "03",
      title: "Result",
      description: project.result,
    },
  ].filter(
    (item): item is {
      number: string;
      title: string;
      description: string;
    } => Boolean(item.description?.trim())
  );

  const highlights =
    project.highlights?.filter((item) => item.trim()) ?? [];

  const deliverables =
    project.deliverables?.filter((item) => item.trim()) ?? [];

  const stack =
    project.stack?.filter((item) => item.trim()) ?? [];

  return (
    <div className="project-detail">
      <JsonLd data={jsonLd} />

      {/* =====================================
          01 — PROJECT INTRODUCTION
      ===================================== */}

      <section className="project-intro">

        <div className="project-topbar">

          <Link href="/work" className="project-back-link">
            <ArrowLeft size={15} />
            <span>All work</span>
          </Link>

          <span className="project-topbar-label">
            SELECTED WORK <span> / </span> CASE STUDY
          </span>

        </div>

        <div className="project-intro-grid">

          <div className="project-intro-main">

            <span className="project-category">
              {category}
            </span>

            <h1>
              {project.title}
              <span className="project-title-dot">.</span>
            </h1>

            <p className="project-description">
              {project.shortDescription}
            </p>

            <div className="project-actions">

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action project-action-primary"
                >
                  View live site
                  <ArrowUpRight size={16} />
                </a>
              ) : (
                <span className="project-action project-action-disabled">
                  Preview unavailable
                </span>
              )}

              <a
                href="#project-highlights"
                className="project-action project-action-secondary"
              >
                Explore the work
                <ArrowDown size={15} />
              </a>

              <Link
                href="/#contact"
                className="project-action project-action-secondary"
              >
                Start a project
                <ArrowUpRight size={15} />
              </Link>

            </div>
          </div>

          {/* PROJECT METADATA */}

          <div className="project-metadata">

            <div className="project-meta-item">
              <span className="project-meta-label">ROLE</span>
              <strong>
                {project.role || "Design & Development"}
              </strong>
            </div>

            <div className="project-meta-item">
              <span className="project-meta-label">STACK</span>
              <strong>
                {stack.length ? stack.join(" · ") : "Custom Technology"}
              </strong>
            </div>

            <div className="project-meta-item">
              <span className="project-meta-label">TYPE</span>
              <strong>{category}</strong>
            </div>

            <div className="project-meta-item">
              <span className="project-meta-label">INDUSTRY</span>
              <strong>{formatLabel(project.industry)}</strong>
            </div>

          </div>
        </div>
      </section>

      {/* =====================================
          02 — PROJECT COVER
      ===================================== */}

      <section className="project-cover-section">

        <div className="project-cover-frame">

          {imageUrl ? (
            <SanityImage
              src={imageUrl}
              alt={`${project.title} project preview`}
              fill
              priority
              sizes="(max-width: 700px) 120vw, (max-width: 1600px) 92vw, 1600px"
            />
          ) : (
            <div className="project-cover-placeholder">
              <span>{project.title}</span>
            </div>
          )}

          <div className="project-cover-caption">
            <span>PROJECT OVERVIEW</span>
            <span>01 / THE WORK</span>
          </div>

        </div>

      </section>

      {/* =====================================
          03 — WHAT WENT INTO IT
      ===================================== */}

      {highlights.length > 0 && (
        <section
          className="project-highlights-section"
          id="project-highlights"
        >

          <div className="project-highlights-container">

            <div className="project-section-topline">
              <span className="project-section-label">
                THE DETAILS / 02
              </span>

              <span className="project-section-note">
                WHAT WENT INTO IT
              </span>
            </div>

            <div className="project-highlights-heading">

              <h2>
                What went
                <br />
                into it<span>.</span>
              </h2>

              <p>
                The features, decisions and details that shaped
                the final experience. Every part has a purpose.
              </p>

            </div>

            <div className="project-highlight-list">

              {highlights.map((item, index) => (
                <article
                  className="project-highlight"
                  key={`${index}-${item}`}
                >
                  <span className="project-highlight-number">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>

                  <p>{item}</p>

                  <ArrowUpRight size={18} />
                </article>
              ))}

            </div>

          </div>
        </section>
      )}

      {/* =====================================
          04 — CHALLENGE / APPROACH / RESULT
      ===================================== */}

      {storyItems.length > 0 && (
        <section
          className="project-story-section"
          id="project-story"
        >

          <div className="project-story-container">

            <div className="project-section-topline">
              <span className="project-story-eyebrow">
                THE WORK / 03
              </span>

              <span className="project-story-note">
                HOW IT CAME TOGETHER
              </span>
            </div>

            <h2 className="project-story-main-heading">
              Challenge, approach, result
              <span>.</span>
            </h2>

            <div className="project-story-grid">

              {storyItems.map((item) => (
                <article
                  className="project-story-card"
                  key={item.number}
                >
                  <span className="project-story-number">
                    {item.number}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </article>
              ))}

            </div>

          </div>
        </section>
      )}

      {/* =====================================
          05 — DELIVERABLES
      ===================================== */}

      {deliverables.length > 0 && (
        <section className="project-deliverables-section">

          <div className="project-capability-container">

            <div className="project-section-topline">
              <span className="project-section-label">
                THE OUTPUT / 04
              </span>

              <span className="project-section-note">
                WHAT WAS DELIVERED
              </span>
            </div>

            <div className="project-capability-heading">
              <h2>
                Made to
                <br />
                make a difference<span>.</span>
              </h2>

              <p>
                The actual pieces delivered to bring the project
                from an idea to a working experience.
              </p>
            </div>

            <div className="project-deliverables-list">
              {deliverables.map((item, index) => (
                <div className="project-deliverable" key={item}>
                  <span>
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <p>{item}</p>
                  <ArrowUpRight size={17} />
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* =====================================
          06 — TECHNOLOGY
      ===================================== */}

      {stack.length > 0 && (
        <section className="project-technology-section">

          <div className="project-technology-container">

            <div>
              <span className="project-section-label">
                THE TOOLKIT / 05
              </span>

              <h2>
                Technology<span>.</span>
              </h2>

              <p>
                The tools and technologies behind the experience.
              </p>
            </div>

            <div className="project-chip-list">
              {stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* =====================================
          07 — LIVE PROJECT
      ===================================== */}

      {project.liveUrl && (
        <section className="project-live-section">

          <div className="project-live-container">

            <div className="project-live-top">
              <span>THE FINISHED PRODUCT / 06</span>
              <span>READY TO EXPLORE?</span>
            </div>

            <div className="project-live-content">

              <div>
                <h2>
                  See it
                  <br />
                  in action<span>.</span>
                </h2>

                <p>
                  The work is done. Now experience the finished
                  product for yourself.
                </p>
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-live-button"
              >
                Visit live project
                <ExternalLink size={17} />
              </a>

            </div>

          </div>
        </section>
      )}

      {/* =====================================
          08 — FINAL CTA
      ===================================== */}

      <section className="project-detail-footer">

        <div className="project-footer-inner">

          <span className="project-footer-eyebrow">
            HAVE SOMETHING IN MIND?
          </span>

          <h2>
            Your next idea
            <br />
            starts here<span>.</span>
          </h2>

          <p>
            Have a website, application or digital product
            in mind? Let&apos;s make something meaningful.
          </p>

          <Link
            href="/#contact"
            className="project-contact-link"
          >
            Start a conversation
            <ArrowUpRight size={18} />
          </Link>

        </div>

        <div className="project-footer-bottom">

          <Link href="/work" className="project-all-work">
            <ArrowLeft size={15} />
            Explore all projects
          </Link>

          <span>DESIGNED & BUILT WITH PURPOSE.</span>

        </div>

      </section>

    </div>
  );
}
