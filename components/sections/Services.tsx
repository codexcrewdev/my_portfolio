
"use client";

import {
  PanelsTopLeft,
  Globe2,
  Layers3,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";

import "./Services.css";

const services = [
  {
    number: "01",
    category: "LANDING PAGES",
    title: "Landing Pages",
    description:
      "Focused digital experiences designed to capture attention, communicate value and turn visitors into customers.",
    detail: "Campaigns · Product Pages · Lead Generation",
    icon: PanelsTopLeft,
    className: "service-card-large service-card-featured",
  },
  {
    number: "02",
    category: "WEBSITES",
    title: "Websites",
    description:
      "Distinctive, responsive websites that establish a strong digital presence and bring brands to life.",
    detail: "Business Websites · Portfolios · CMS",
    icon: Globe2,
    className: "service-card-small",
  },
  {
    number: "03",
    category: "DIGITAL PRODUCTS",
    title: "Products",
    description:
      "Custom digital platforms that solve real problems and turn ambitious ideas into useful products.",
    detail: "SaaS · Dashboards · Web Applications",
    icon: Layers3,
    className: "service-card-small",
  },
  {
    number: "04",
    category: "MOBILE APPLICATIONS",
    title: "Mobile Apps",
    description:
      "Intuitive mobile applications designed to deliver useful, seamless experiences on the go.",
    detail: "Android · iOS · Cross-platform Apps",
    icon: Smartphone,
    className: "service-card-large",
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-inner">
        <header className="services-header">
          <div className="services-label">
            <span className="services-label-dot" />
            <span>02 / WHAT I DO</span>
          </div>

          <span className="services-header-note">
            CAPABILITIES & EXPERTISE
          </span>
        </header>

        <div className="services-intro">
          <div>
            <p className="services-eyebrow">
              BUILT WITH INTENTION.
            </p>

            <h2>
              What I bring
              <br />
              to the <span>table.</span>
            </h2>
          </div>

          <p className="services-intro-description">
            Different disciplines. One engineering mindset.
            I turn complex ideas into meaningful digital experiences.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                className={`service-card ${service.className}`}
                key={service.number}
              >
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <span className="service-category">
                    {service.category}
                  </span>

                  <span className="service-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                </div>

                <div className="service-card-content">
                  <p className="service-card-kicker">
                    WHAT I CREATE
                  </p>

                  <h3>{service.title}</h3>

                  <p className="service-description">
                    {service.description}
                  </p>

                  <p className="service-detail">
                    {service.detail}
                  </p>
                </div>

                <div className="service-card-bottom">
                  <span>EXPLORE CAPABILITY</span>

                  <span className="service-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <footer className="services-footer">
          <span>FOUR DISCIPLINES</span>
          <span>ONE ENGINEERING MINDSET.</span>
        </footer>
      </div>
    </section>
  );
}
