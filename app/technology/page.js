"use client";

import { useState } from "react";
import Link from "next/link";
import "./technology.css";

const technologies = [
  {
    id: "01",
    category: "AERIAL SYSTEMS",
    title: "Purpose-built flight concepts",
    description:
      "Exploring how aerial platforms could support selected healthcare logistics needs.",
    image: "/tech-drone.png",
    imageAlt: "Conceptual medical delivery drone flying above clouds",
  },
  {
    id: "02",
    category: "MEDICAL PAYLOADS",
    title: "Designed around what matters",
    description: "Investigating concepts for medical transport containers.",
    image: "/tech-payload.png",
    imageAlt: "Gloved hand holding a medical sample tube",
  },
  {
    id: "03",
    category: "CONNECTED LOGISTICS",
    title: "A more connected journey",
    description:
      "Exploring how digital coordination could help connect healthcare facilities and teams.",
    image: "/tech-traceability.png",
    imageAlt: "Person monitoring logistics on computer screens",
  },
  {
    id: "04",
    category: "SAFETY & VALIDATION",
    title: "Responsibility by design",
    description:
      "Recognising that any future application would require appropriate testing, safety measures, and approvals.",
    image: "/tech-software.png",
    imageAlt: "Medical professional in protective gear",
  },
];

const process = [
  { id: "01", title: "Understand", detail: "the need" },
  { id: "02", title: "Explore", detail: "the concept" },
  { id: "03", title: "Evaluate", detail: "feasibility" },
  { id: "04", title: "Develop", detail: "responsibly" },
];

export default function TechnologyPage() {
  const [activeTech, setActiveTech] = useState(0);

  return (
    <main className="technology-page">
      {/* HERO */}
      <section className="technology-hero-cinematic">
        <div className="technology-hero-bg"></div>
        <div className="aeromed-container technology-hero-inner">
          <div className="technology-hero-content">
            <p className="technology-eyebrow">
              <span />
              TECHNOLOGY & EXPLORATION
            </p>

            <h1>
              Where aerospace
              <br />
              meets <span>care.</span>
            </h1>

            <p className="technology-hero-description">
              We are exploring how aerial systems, purpose-designed medical
              payloads, and connected logistics could contribute to the future
              movement of healthcare essentials.
            </p>

            <div className="technology-hero-actions">
              <a className="button-dark" href="#technology-areas">
                Explore our approach <span>→</span>
              </a>
              <span className="technology-stage-note">
                CONCEPT & DEVELOPMENT
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PILLAR STRIP */}
      <nav className="technology-pillars" aria-label="Technology pillars">
        <div className="technology-pillar">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          Purpose-led engineering
        </div>
        <div className="technology-pillar">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
          Healthcare-aware design
        </div>
        <div className="technology-pillar">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
          Responsible development
        </div>
      </nav>

      {/* TECHNOLOGY CARDS (ACCORDION CAROUSEL) */}
      <section id="technology-areas" className="technology-areas-section">
        <div className="aeromed-container">
          <div className="technology-section-heading">
            <div className="technology-intro">
              <p className="technology-eyebrow">
                <span />
                AREAS OF EXPLORATION
              </p>
              <h2>
                Technology with a
                <br />
                clear <span>purpose.</span>
              </h2>
              <p className="technology-intro-copy">
                Our approach considers the complete journey—not only the
                aircraft, but also the medical payload, coordination
                requirements, and responsibilities surrounding a potential
                future service.
              </p>

              <div className="tech-nav-controls">
                <button
                  onClick={() => setActiveTech((prev) => Math.max(0, prev - 1))}
                  aria-label="Previous slide"
                >
                  ←
                </button>
                <button
                  onClick={() =>
                    setActiveTech((prev) =>
                      Math.min(technologies.length - 1, prev + 1),
                    )
                  }
                  aria-label="Next slide"
                >
                  →
                </button>

                <div className="tech-progress-bar">
                  <span className="tech-current-num">0{activeTech + 1}</span>
                  <span className="tech-total-num">/ 04</span>
                  <div className="tech-progress-track">
                    <div
                      className="tech-progress-fill"
                      style={{ width: `${((activeTech + 1) / 4) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="tech-editorial-grid">
              {technologies.map((tech, index) => {
                const isActive = index === activeTech;

                return (
                  <article
                    className={`tech-editorial-card ${isActive ? "is-active" : ""}`}
                    key={tech.id}
                    onMouseEnter={() => setActiveTech(index)}
                    onClick={() => setActiveTech(index)}
                  >
                    <div className="tech-editorial-image">
                      <img src={tech.image} alt={tech.imageAlt} />
                    </div>

                    <div className="tech-card-overlay"></div>

                    <div className="tech-editorial-content">
                      <div className="tech-content-top">
                        <span className="tech-editorial-id">
                          {tech.id} <span>/ 04</span>
                        </span>
                        <p className="tech-editorial-category">
                          {tech.category}
                        </p>
                      </div>

                      <div className="tech-content-bottom">
                        <h3>{tech.title}</h3>
                        <p className="tech-editorial-desc">
                          {tech.description}
                        </p>

                        <div className="tech-editorial-arrow">
                          <span>↗</span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION (Dark Theme) */}
      <section id="our-process" className="technology-process-dark">
        <div className="technology-process-image">
          <img src="/doctor.jpg" alt="Medical professional working in a lab" />
        </div>

        <div className="technology-process-content">
          <div className="technology-process-copy">
            <p className="technology-eyebrow-dark">
              <span />
              OUR PROCESS
            </p>

            <h2>
              Thoughtful progress.
              <br />
              Step by <span>step.</span>
            </h2>

            <p>
              From concept to potential impact, our journey follows a structured
              approach.
            </p>
          </div>

          <div className="technology-process-steps">
            {process.map((step) => (
              <div className="technology-process-step" key={step.id}>
                <div className="process-circle-wrapper">
                  <div className="process-circle" />
                </div>
                <span className="process-number">{step.id}</span>
                <span className="process-title">{step.title}</span>
                <span className="process-detail">{step.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION CTA */}
      <section className="technology-vision-cta">
        <div className="aeromed-container technology-vision-inner">
          <div className="vision-cta-copy">
            <p className="technology-eyebrow">
              <span />
              OUR VISION
            </p>
            <h2>
              Advancing healthcare
              <br />
              logistics <span>from the sky.</span>
            </h2>
          </div>

          <div className="vision-divider"></div>

          <div className="vision-cta-right">
            <p>
              With innovation at our core, AeroMed aims to explore how aerial
              logistics can help build a more connected, accessible and
              responsive healthcare ecosystem.
            </p>
            <Link className="vision-button" href="/partners">
              Partner With Us <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
