
"use client";

import { useState, type FormEvent } from "react";
// import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import "./Contact.css";

const projectTypes = [
  "Website",
  "SaaS product",
  "E-commerce",
  "Custom app",
];

export default function Contact() {
  const [projectType, setProjectType] = useState("Website");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const recipient = "hello@srivatsajbhat.me";

    const subject = encodeURIComponent(
      `Project enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Company / Project: ${company || "Not provided"}\n` +
      `Project type: ${projectType}\n\n` +
      `Project details:\n${message}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* Section header */}
        <header className="contact-header">
          <span className="contact-eyebrow">
            CONTACT / 04
          </span>

          <span className="contact-header-line" />

          <span className="contact-availability-label">
            AVAILABLE FOR SELECT PROJECTS
          </span>
        </header>

        {/* Main layout */}
        <div className="contact-layout">

          {/* Left introduction */}
          <div className="contact-intro">
            <h2>
              Let’s make
              <br />
              something
              <br />
              useful<span>.</span>
            </h2>

            <p className="contact-intro-description">
              Tell me what you’re building, where you’re stuck,
              or what you want to improve. I’ll get back with
              a clear next step.
            </p>

            <div className="contact-meta">
              <div className="contact-meta-row">
                <span>BASED IN</span>
                <strong>INDIA</strong>
              </div>

              <div className="contact-meta-row">
                <span>WORKING</span>
                <strong>WORLDWIDE</strong>
              </div>
            </div>

            <div className="contact-status">
              <span className="contact-status-dot" />
              <span>Currently accepting select projects</span>
            </div>

            <a
              href="mailto:hello@srivatsajbhat.me"
              className="contact-email"
            >
              <span>Prefer email?</span>
              <strong>hello@srivatsajbhat.me</strong>
              <ArrowUpRight />
            </a>

            {/* Portrait */}
            <div className="contact-portrait">
              <div className="contact-portrait-glow" />

              {/* <Image
                src="/images/srivatsa.webp"
                alt="Srivatsa J Bhat"
                fill
                sizes="(max-width: 700px) 45vw, 280px"
                className="contact-portrait-image"
              /> */}
            </div>
          </div>

          {/* Enquiry form */}
          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span className="contact-form-kicker">
                <span />
                PROJECT DETAILS
              </span>

              <h3>Start a conversation</h3>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="contact-fields-grid">

                <label className="contact-field">
                  <span>Your name</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </label>

                <label className="contact-field">
                  <span>Email address</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </label>

                <label className="contact-field">
                  <span>Company / project</span>
                  <input
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder="Company or project name"
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                  />
                </label>

                <fieldset className="contact-project-field">
                  <legend>Project type</legend>

                  <div className="contact-project-options">
                    {projectTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        className={
                          projectType === type
                            ? "contact-project-option selected"
                            : "contact-project-option"
                        }
                        onClick={() => setProjectType(type)}
                        aria-pressed={projectType === type}
                      >
                        {projectType === type && (
                          <Check size={12} />
                        )}
                        {type}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              <label className="contact-field contact-message-field">
                <span>Tell me about the project</span>
                <textarea
                  name="message"
                  placeholder="Goals, scope, timeline — whatever you know so far."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                  rows={5}
                />
              </label>

              <div className="contact-form-footer">
                <button
                  type="submit"
                  className="contact-submit"
                >
                  Send project enquiry
                  <ArrowUpRight size={17} />
                </button>

                <span className="contact-response-note">
                  Usually replies within 1–2 business days.
                </span>
              </div>
            </form>

            <span className="contact-vertical-note">
              AVAILABLE WORLDWIDE
            </span>
          </div>
        </div>

        {/* Bottom note */}
        <footer className="contact-bottom">
          <span>GOOD IDEAS START WITH A CONVERSATION.</span>
          <span>SRIVATSA J BHAT © 2026</span>
        </footer>
      </div>
    </section>
  );
}
