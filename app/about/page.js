import Link from "next/link";
import "./about.css";

export default function AboutPage() {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-bg"></div>

        <div className="aeromed-container about-hero-inner">
          <div className="about-hero-copy">
            <p className="solutions-eyebrow">
              <span /> ABOUT AEROMED
            </p>
            <h1>
              Critical care.
              <br />
              <span>Without boundaries.</span>
            </h1>
            <p className="hero-subtext">
              AeroMed by Mavion Aerospace is a dedicated healthcare logistics
              and medical technology brand, built to connect healthcare
              facilities, save time and bring critical care closer to the people
              who need it most.
            </p>
            <Link href="#tri" className="btn-hero-cta">
              Our Mission <span>→</span>
            </Link>
          </div>

          <div className="about-hero-logo-container">
            <img
              src="/aerologo1.png"
              alt="AeroMed Logo"
              className="floating-logo"
            />
          </div>
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="about-mission-section" id="tri">
        <div className="aeromed-container about-mission-inner">
          <div className="mission-intro">
            <p className="solutions-eyebrow">
              <span /> OUR MISSION
            </p>
            <h2>
              Moving what
              <br />
              matters <span className="text-orange">most.</span>
            </h2>
            <p>
              Time-sensitive medical supplies can be difficult to move between
              hospitals, laboratories, blood banks and remote healthcare
              facilities. AeroMed exists to solve this challenge with safe,
              efficient and reliable aerial logistics.
            </p>
            <Link href="/solutions" className="btn-sage">
              Our Solutions <span>→</span>
            </Link>
          </div>

          <div className="mission-cards">
            <div className="mission-card">
              <div className="mc-icon">✚</div>
              <h3>Critical supplies</h3>
              <p>Planned delivery of eligible emergency medical supplies.</p>
            </div>
            <div className="mission-card">
              <div className="mc-icon">⌘</div>
              <h3>Healthcare connectivity</h3>
              <p>Connect hospitals, laboratories and distribution hubs.</p>
            </div>
            <div className="mission-card">
              <div className="mc-icon">◎</div>
              <h3>Last-mile access</h3>
              <p>Support hard-to-reach healthcare locations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story-section">
        <div className="story-image">
          <img
            src="/lab-scientist.png"
            alt="Scientist working with medical supplies"
          />
        </div>
        <div className="story-copy">
          <p className="solutions-eyebrow">
            <span /> OUR STORY
          </p>
          <h2>
            Engineering a healthier,
            <br />
            more <span className="text-orange">connected</span> world.
          </h2>
          <p>
            AeroMed combines aerospace engineering, advanced technology and
            healthcare expertise to create reliable and scalable medical
            logistics solutions. As part of the Mavion Aerospace ecosystem, we
            bring the same precision, safety and innovation from the skies to
            healthcare.
          </p>
          <a
            href="https://www.mavionaerospace.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Learn more about Mavion Aerospace <span>→</span>
          </a>
        </div>
      </section>

      {/* ADVANTAGE STRIP */}
      <section className="about-advantage-strip">
        <div className="aeromed-container advantage-strip-inner">
          <div className="advantage-intro">
            <p className="solutions-eyebrow">
              <span /> THE AEROMED ADVANTAGE
            </p>
            <h2>
              Purpose-built for the{" "}
              <span className="text-orange">journey.</span>
            </h2>
          </div>
          <div className="advantage-items">
            <div className="adv-item">
              <div className="adv-icon">🛡</div>
              <h4>Secure medical cargo handling</h4>
              <p>Temperature-controlled and tamper-evident systems.</p>
            </div>
            <div className="adv-item">
              <div className="adv-icon">🗺</div>
              <h4>Mission planning and flight monitoring</h4>
              <p>Real-time tracking and operational oversight.</p>
            </div>
            <div className="adv-item">
              <div className="adv-icon">🌡</div>
              <h4>Temperature and shipment traceability</h4>
              <p>Where supported.</p>
            </div>
            <div className="adv-item">
              <div className="adv-icon">⌘</div>
              <h4>Scalable hub-to-hub infrastructure</h4>
              <p>Built for growing demand and wider reach.</p>
            </div>
          </div>
        </div>
      </section>

      {/* THE NETWORK (DARK SECTION) */}
      <section className="about-network-dark">
        <div className="network-dark-bg"></div>
        <div className="aeromed-container">
          <div className="network-dark-inner">
            <div className="network-dark-copy">
              <p className="solutions-eyebrow">
                <span /> THE NETWORK
              </p>
              <h2>
                Beyond a<br />
                <span className="text-orange">single delivery.</span>
              </h2>
              <p>
                AeroMed connects a wider healthcare ecosystem — linking
                hospitals, laboratories, distribution hubs and remote health
                centres through a coordinated network of people, technology and
                infrastructure.
              </p>

              <Link href="/healthcare-network" className="btn-network-dark">
                Explore Our Network <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERSHIPS */}
      <section className="about-partnerships">
        <div className="aeromed-container partnerships-inner">
          <div className="partnerships-intro">
            <p className="solutions-eyebrow">
              <span /> PARTNERSHIPS
            </p>
            <h2>
              Built to work with{" "}
              <span className="text-orange">healthcare.</span>
            </h2>
            <p>
              We collaborate with hospitals, healthcare institutions, technology
              partners, regulatory bodies and government agencies to ensure
              safe, compliant and scalable deployment.
            </p>
            <Link
              href="/partners"
              className="text-link"
              style={{ marginTop: "24px", display: "inline-flex" }}
            >
              Partner With Us <span>→</span>
            </Link>
          </div>

          <div className="partnerships-grid">
            <div className="p-card">
              <div className="p-icon-wrapper">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21h18M9 21V11l3-2 3 2v10M9 17h6" />
                  <path d="M12 3v4M10 5h4" />
                </svg>
              </div>
              <h4>Healthcare institutions</h4>
              <p>Hospitals, labs, blood banks and health networks.</p>
            </div>

            <div className="p-card">
              <div className="p-icon-wrapper">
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
              <h4>Technology partners</h4>
              <p>Innovation for safer, smarter logistics.</p>
            </div>

            <div className="p-card">
              <div className="p-icon-wrapper">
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
              <h4>Regulatory &amp; safety</h4>
              <p>Compliance, certification and operational safety.</p>
            </div>

            <div className="p-card">
              <div className="p-icon-wrapper">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M4 8l8-6 8 6v2H4V8z" />
                </svg>
              </div>
              <h4>Government &amp; public sector</h4>
              <p>Enable wider access and community impact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="about-closing-cta">
        <div className="aeromed-container">
          <div className="closing-cta-inner">
            <div className="cta-text">
              <p className="solutions-eyebrow">
                <span /> BUILD THE NEXT HEALTHCARE NETWORK
              </p>
              <h2>
                Let's bring healthcare <span>closer.</span>
              </h2>
            </div>
            <div className="cta-action">
              <Link href="/partners" className="btn-copper">
                Partner With AeroMed <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
