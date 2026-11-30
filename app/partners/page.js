"use client";

import { useState } from "react";
import Link from "next/link";
import "./partners.css";

const partnerTypes = [
  {
    id: "01",
    title: "Hospital Networks",
    description:
      "Exploring integrations with health systems, laboratories, and clinical facilities to streamline inter-facility logistics.",
  },
  {
    id: "02",
    title: "Government & Public Health",
    description:
      "Aligning with public health initiatives to support remote access, emergency response, and regional medical supply chains.",
  },
  {
    id: "03",
    title: "OEMs & Technology",
    description:
      "Collaborating with aerospace manufacturers, software developers, and medical device OEMs to build connected hardware solutions.",
  },
  {
    id: "04",
    title: "Enterprise Enquiries",
    description:
      "Engaging with large-scale logistics providers and healthcare groups looking to future-proof their distribution networks.",
  },
];

const trustPillars = [
  {
    title: "Aviation-Grade Safety",
    text: "Every concept is evaluated against rigorous aerospace safety protocols, ensuring reliability in critical medical environments.",
  },
  {
    title: "Regulatory Alignment",
    text: "We design with compliance in mind, actively mapping our concepts against aviation, healthcare, and data privacy regulations.",
  },
  {
    title: "Secure Traceability",
    text: "Our systems are architected to provide end-to-end chain of custody, ensuring the integrity of every medical payload.",
  },
];

export default function PartnersPage() {
  const [form, setForm] = useState({
    fullName: "",
    workEmail: "",
    organization: "",
    partnershipType: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.fullName ||
      !form.workEmail ||
      !form.organization ||
      !form.partnershipType ||
      !form.message
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const subject = `Partnership Enquiry — ${form.organization}`;

    const body = `Hello AeroMed Team,

I'm reaching out regarding a potential partnership.

Full Name: ${form.fullName}
Work Email: ${form.workEmail}
Organization: ${form.organization}
Partnership Type: ${form.partnershipType}

Message:
${form.message}

Best regards,
${form.fullName}`;

    window.location.href = `mailto:info@mavionserospace.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="partners-page">
      {/* HERO SECTION */}
      <section className="partners-hero-split">
        <div className="partners-hero-bg"></div>

        <div className="aeromed-container partners-hero-inner">
          <div className="partners-hero-copy">
            <p className="solutions-eyebrow">
              <span />
              PARTNER WITH US
            </p>
            <h1>
              Building partnerships.
              <br />
              <span>Delivering better</span>
              <br />
              <span>healthcare.</span>
            </h1>
            <p className="partners-hero-description">
              Together, we can advance medical logistics, expand access to
              critical care, and create a healthier, more connected world.
            </p>

            <Link href="#contact-form" className="btn-partner-hero">
              Explore Partnership Opportunities <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP ECOSYSTEM GRID */}
      <section className="partners-ecosystem-split">
        <div className="aeromed-container">
          <div className="ecosystem-inner">
            <div className="ecosystem-copy">
              <p className="solutions-eyebrow">
                <span />
                WHY PARTNER WITH AEROMED
              </p>
              <h2>
                A stronger network
                <br />
                for a <span>healthier tomorrow.</span>
              </h2>
              <p>
                We believe in the power of collaboration. By partnering with
                industry leaders, healthcare providers and innovators, we can
                deliver scalable solutions that save lives and improve
                healthcare outcomes.
              </p>
            </div>

            <div className="ecosystem-cards">
              <div className="eco-card">
                <div className="eco-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <h3>Trust & Safety</h3>
                <p>A commitment to highest standards.</p>
              </div>

              <div className="eco-card">
                <div className="eco-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z" />
                  </svg>
                </div>
                <h3>Innovation</h3>
                <p>Together, we go further.</p>
              </div>

              <div className="eco-card">
                <div className="eco-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </div>
                <h3>Shared Growth</h3>
                <p>Growing impact, together.</p>
              </div>

              <div className="eco-card">
                <div className="eco-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <h3>Global Reach</h3>
                <p>A healthier world, within reach.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST & SAFETY */}
      <section className="partners-trust-bg">
        <div className="aeromed-container">
          <div className="trust-content-inner">
            <p className="solutions-eyebrow">
              <span />
              COLLABORATION IN ACTION
            </p>
            <h2>
              Bridging expertise
              <br />
              <span>across industries.</span>
            </h2>
            <p className="trust-intro">
              From aerospace engineering to clinical care, AeroMed brings
              together diverse expertise to develop and deploy next-generation
              medical logistics solutions.
            </p>
            <Link href="#contact-form" className="btn-trust-outline">
              Partner With Us <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* PARTNER JOURNEY */}
      <section className="partner-journey">
        <svg
          className="journey-svg-defs"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="journeyWave" clipPathUnits="objectBoundingBox">
              <path
                d="
                  M 0 0.10
                  C 0.18 0.02, 0.32 0.02, 0.50 0.07
                  C 0.70 0.13, 0.84 0.13, 1 0.05
                  L 1 0.90
                  C 0.82 0.98, 0.68 0.98, 0.50 0.93
                  C 0.30 0.87, 0.14 0.88, 0 0.95
                  Z
                "
              />
            </clipPath>
          </defs>
        </svg>

        <div className="journey-background"></div>

        <div className="aeromed-container">
          <div className="journey-inner">
            <div className="journey-intro">
              <p className="solutions-eyebrow">
                <span /> THE PARTNER JOURNEY
              </p>
              <h2>
                From vision
                <br />
                to <span>real-world impact.</span>
              </h2>
              <p>A clear path to collaboration, designed for mutual success.</p>
            </div>

            <div className="journey-timeline">
              <div className="timeline-line"></div>

              <div className="journey-step">
                <div className="journey-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </div>
                <h3>
                  <span>1.</span> Discover
                </h3>
                <p>
                  Explore opportunities
                  <br />
                  and align goals.
                </p>
              </div>

              <div className="journey-step">
                <div className="journey-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <h3>
                  <span>2.</span> Collaborate
                </h3>
                <p>
                  Co-create solutions
                  <br />
                  together.
                </p>
              </div>

              <div className="journey-step">
                <div className="journey-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <h3>
                  <span>3.</span> Validate
                </h3>
                <p>
                  Test and refine
                  <br />
                  for real-world use.
                </p>
              </div>

              <div className="journey-step">
                <div className="journey-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
                  </svg>
                </div>
                <h3>
                  <span>4.</span> Grow
                </h3>
                <p>
                  Scale impact
                  <br />
                  across communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LET'S PARTNER CTA */}
      <section className="partners-cta" id="contact-form">
        <div className="partners-cta-background"></div>
        <div className="partners-cta-glow"></div>

        <div className="aeromed-container">
          <div className="partners-cta-inner">
            <div className="partners-cta-copy">
              <p className="solutions-eyebrow">
                <span />
                LET'S PARTNER
              </p>

              <h2>
                Together, we can
                <br />
                bring healthcare <span>closer.</span>
              </h2>

              <p className="cta-description">
                Partner with AeroMed to explore medical logistics and aerial
                delivery solutions for your organization.
              </p>

              <div className="cta-trust-points">
                <span>✦ Collaborative innovation</span>
                <span>✦ Healthcare-focused solutions</span>
              </div>
            </div>

            <div className="partners-form-wrapper">
              <form className="partners-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="email"
                    name="workEmail"
                    placeholder="Work Email"
                    value={form.workEmail}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <input
                    type="text"
                    name="organization"
                    placeholder="Organization Name"
                    value={form.organization}
                    onChange={handleChange}
                    required
                  />

                  <select
                    name="partnershipType"
                    value={form.partnershipType}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Partnership Type
                    </option>
                    <option value="hospital">Hospital Network</option>
                    <option value="gov">Government / Public Health</option>
                    <option value="oem">OEM / Technology</option>
                    <option value="enterprise">Enterprise Enquiry</option>
                  </select>
                </div>

                <textarea
                  name="message"
                  rows={3}
                  placeholder="Tell us about your partnership goals..."
                  value={form.message}
                  onChange={handleChange}
                  required
                ></textarea>

                <button type="submit" className="cta-submit-button">
                  Submit Enquiry <span>→</span>
                </button>

                {error && (
                  <p
                    style={{
                      color: "#f87171",
                      marginTop: "12px",
                      fontSize: "14px",
                    }}
                  >
                    {error}
                  </p>
                )}
              </form>

              <p className="form-note">
                Let's explore how we can build a more connected healthcare
                future.
              </p>
            </div>
          </div>

          <div className="cta-brand-banner">
            <div className="cta-brand-logo">
              <img src="/aerologo.png" alt="AeroMed by Mavion Aerospace" />
            </div>

            <div className="cta-brand-divider"></div>

            <div className="cta-brand-message">
              Innovating together for a
              <br />
              <span>healthier tomorrow.</span>
            </div>

            <div className="cta-brand-drone">
              <img src="/drone.png" alt="AeroMed medical delivery drone" />
            </div>

            <div className="cta-brand-orbit"></div>
          </div>

          <p className="cta-disclaimer">
            AeroMed is a concept-stage initiative by Mavion Aerospace. We do not
            currently operate active delivery services. Enquiries are for
            exploratory partnerships and future development.
          </p>
        </div>
      </section>
    </main>
  );
}
