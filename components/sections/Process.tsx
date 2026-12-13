
"use client";

import { useState } from "react";
import { ArrowUpRight, Code2, Layers3, Rocket } from "lucide-react";
import "./Process.css";

const steps = [
  {
    number: "01",
    label: "DISCOVER",
    title: "Scope the outcome",
    description:
      "What the page or product has to do — lead, book, sell, or keep users coming back.",
    detail:
      "We start with the problem, understand your audience and establish clear goals before deciding what to build.",
    tags: ["BRIEF", "GOALS", "AUDIENCE"],
    output: "AGREED OUTCOME",
    icon: Code2,
  },
  {
    number: "02",
    label: "DESIGN",
    title: "Design the system",
    description:
      "Structure, typography and interface around the outcome — not decoration first.",
    detail:
      "We shape the user experience, information architecture and visual language into a cohesive design system.",
    tags: ["WIREFRAMES", "UI", "DESIGN SYSTEM"],
    output: "DESIGN DIRECTION",
    icon: Layers3,
  },
  {
    number: "03",
    label: "BUILD",
    title: "Build production-ready",
    description:
      "Responsive, maintainable and ready to go live.",
    detail:
      "We develop the frontend, backend and integrations, with attention to performance, reliability and responsiveness.",
    tags: ["CODE", "INTEGRATION", "TESTING"],
    output: "WORKING PRODUCT",
    icon: Code2,
  },
  {
    number: "04",
    label: "LAUNCH",
    title: "Launch & hand off",
    description:
      "Ship, refine and leave you with something you can run.",
    detail:
      "We deploy, test and hand over the finished product, with the support and guidance needed to move forward.",
    tags: ["DEPLOY", "HANDOFF", "SUPPORT"],
    output: "LIVE PRODUCT",
    icon: Rocket,
  },
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="process-section" id="process">
      <div className="process-container">
        <header className="process-heading">
          <div>
            <span className="process-eyebrow">PROCESS / 03</span>

            <h2>
              From brief to
              <br />
              a <span>live product.</span>
            </h2>

            <p className="process-intro">
              A clear path from the first conversation to something
              ready for real users.
            </p>
          </div>

          <span className="process-heading-note">
            HOW ENGAGEMENTS RUN — 04 STEPS
          </span>
        </header>
      </div>

      <div className="process-board">
        {steps.map((step, index) => {
          const isActive = activeStep === index;
          const Icon = step.icon;

          return (
            <button
              type="button"
              key={step.number}
              className={`process-card ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveStep(index)}
              aria-pressed={isActive}
              aria-label={`Show process step ${step.number}: ${step.label}`}
            >
              {isActive ? (
                <>
                  <div className="process-card-top">
                    <span>
                      STEP {step.number} / {step.label}
                    </span>
                    <span className="process-active-indicator">
                      ACTIVE
                    </span>
                  </div>

                  <div className="process-card-main">
                    <div className="process-card-copy">
                      <h3>{step.title}</h3>
                      <p>{step.detail}</p>
                    </div>

                    <div className="process-graphic" aria-hidden="true">
                      <span className="process-graphic-number">
                        {step.number}
                      </span>

                      <span className="process-graphic-cross horizontal" />
                      <span className="process-graphic-cross vertical" />

                      <span className="process-target-ring ring-one" />
                      <span className="process-target-ring ring-two" />
                      <span className="process-target-ring ring-three" />

                      <span className="process-target-center" />
                      <span className="process-target-dot" />
                      <span className="process-target-line" />

                      <span className="process-target-pointer">
                        <span />
                      </span>
                    </div>
                  </div>

                  <div className="process-card-bottom">
                    <div className="process-tags">
                      {step.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    {/* <span className="process-next-button">
                      <span>NEXT</span>
                      <ArrowUpRight />
                    </span> */}

                    <div className="process-output">
                      <span />
                      OUTPUT / {step.output}
                    </div>
                  </div>
                </>
              ) : (
                <div className="process-card-compact">
                  <span className="process-card-number">
                    {step.number}
                  </span>

                  <span className="process-card-rule" />

                  <span className="process-card-label">
                    {step.label}
                  </span>

                  <Icon className="process-card-icon" />

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  <span className="process-card-link">
                    VIEW STEP <ArrowUpRight />
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
