
"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  PanelsTopLeft,
  Layers3,
  ShoppingBag,
  CalendarDays,
  Palette,
  Smartphone,
} from "lucide-react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./ServicesPage.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Purpose-built websites that communicate your brand, support your business and deliver a seamless experience.",
    details: ["Business websites", "Custom development", "Responsive experiences"],
    icon: Code2,
    className: "service-card-web",
    theme: "lime",
  },
  {
    number: "02",
    title: "Landing Pages",
    description:
      "Focused landing pages designed to communicate value, capture attention and turn visitors into customers.",
    details: ["Campaign pages", "Lead generation", "Conversion-focused design"],
    icon: PanelsTopLeft,
    className: "service-card-landing",
    theme: "dark",
  },
  {
    number: "03",
    title: "SaaS Products",
    description:
      "From the first product idea to a working platform, I build useful and scalable digital products.",
    details: ["SaaS platforms", "Dashboards", "User workflows"],
    icon: Layers3,
    className: "service-card-saas",
    theme: "light",
  },
  {
    number: "04",
    title: "E-commerce",
    description:
      "Online shopping experiences with thoughtful product discovery, cart flows and checkout journeys.",
    details: ["Online stores", "Product catalogues", "Commerce integrations"],
    icon: ShoppingBag,
    className: "service-card-commerce",
    theme: "dark",
  },
  {
    number: "05",
    title: "Booking Platforms",
    description:
      "Booking experiences that make availability, scheduling and reservations easier to manage.",
    details: ["Appointment booking", "Availability systems", "Management dashboards"],
    icon: CalendarDays,
    className: "service-card-booking",
    theme: "light",
  },
  {
    number: "06",
    title: "Product UI Design",
    description:
      "Clear, intuitive interfaces that make complex digital products easier to understand and use.",
    details: ["Interface design", "Design systems", "User experience"],
    icon: Palette,
    className: "service-card-ui",
    theme: "dark",
  },
  {
  number: "07",
  title: "Mobile Application Development",
  description:
    "Powerful, user-friendly mobile applications built to deliver seamless experiences across Android and iOS devices.",
  details: [
    "Android App Development",
    "iOS App Development",
    "Cross-platform Applications",
    "API Integration",
  ],
  icon: Smartphone,
  className: "service-card-mobile",
  theme: "lime",
},
];

export default function ServicesPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const heroElements = gsap.utils.toArray<HTMLElement>(
        ".services-hero-animate"
      );

      gsap.from(heroElements, {
        y: 45,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".service-card").forEach((card) => {
        gsap.from(card, {
          y: 45,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      });
    },
    { scope: pageRef }
  );

  return (
    <div className="services-page" ref={pageRef}>
      {/* HERO */}
      <section className="services-hero">
        <div className="services-hero-inner">
          <div className="services-eyebrow services-hero-animate">
            <span>01 // SERVICES</span>
            <i />
            <span>INDIA · WORLDWIDE</span>
          </div>

          <div className="services-hero-title services-hero-animate">
            <h1>
              DEVELOPMENT
              <span className="services-outline-title">
                SERVICES<span className="services-dot">.</span>
              </span>
            </h1>
            <span className="services-background-word">SERVICES</span>
          </div>

          <div className="services-hero-bottom">
            <div className="services-hero-copy services-hero-animate">
              <span className="services-red-line" />

              <h2>
                Websites, landing pages, SaaS products, commerce and booking
                platforms.
              </h2>

              <p>
                I design and develop digital products for businesses, combining
                thoughtful interfaces with reliable engineering. Every
                engagement is shaped around the audience, the requirements and
                the outcome.
              </p>

              <a href="#all-services" className="services-browse-button">
                BROWSE ALL SERVICES <ArrowDown size={15} />
              </a>
            </div>

            <div className="services-stats services-hero-animate">
              <div className="services-stats-grid">
                <div>
                  <strong>06</strong>
                  <span>Service areas</span>
                </div>
                <div>
                  <strong>5+</strong>
                  <span>Industries Served</span>
                </div>
                <div>
                  <strong>∞</strong>
                  <span>Ideas to explore</span>
                </div>
              </div>

              <div className="services-status">
                <span className="services-status-dot" />
                Available for select projects
                <span className="services-status-right">OPEN TO WORK</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="services-grid-section" id="all-services">
        <div className="services-section-container">
          <div className="services-section-heading">
            <div>
              <span className="services-section-label">
                02 // WHAT I CAN BUILD
              </span>
              <h2>
                Areas of <span>expertise.</span>
              </h2>
            </div>
            <p>
              Different challenges need different solutions. Explore the
              services I bring together to build digital experiences.
            </p>
          </div>

          <div className="services-bento-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  className={`service-card ${service.className} ${service.theme}`}
                  key={service.number}
                >
                  <div className="service-card-top">
                    <span>{service.number} / 06</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <div className="service-card-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>

                  <div className="service-card-bottom">
                    <div className="service-card-tags">
                      {service.details.map((detail) => (
                        <span key={detail}>{detail}</span>
                      ))}
                    </div>

                    <span className="service-card-arrow">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="services-process">
        <div className="services-section-container">
          <span className="services-section-label">
            03 // THE APPROACH
          </span>

          <div className="services-process-heading">
            <h2>
              From idea to
              <br />
              <span>something real.</span>
            </h2>
            <p>
              A clear, collaborative process that takes a project from the
              first conversation to launch.
            </p>
          </div>

          <div className="services-process-grid">
            {[
              ["01", "Discover", "Understand the problem and define the outcome."],
              ["02", "Design", "Shape the experience and visual direction."],
              ["03", "Build", "Develop, integrate and test the product."],
              ["04", "Launch", "Deploy, refine and hand over."],
            ].map(([number, title, description]) => (
              <div className="services-process-item" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="services-final-cta">
        <div className="services-final-inner">
          <div className="services-section-label">
            04 // HAVE SOMETHING IN MIND?
          </div>

          <h2>
            Let&apos;s build
            <br />
            something <span>meaningful.</span>
          </h2>

          <p>
            Have an idea, a business challenge or a product to bring to life?
            Let&apos;s talk about what comes next.
          </p>

          <Link href="/#contact" className="services-contact-button">
            START A PROJECT <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
