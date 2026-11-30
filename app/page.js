export default function Home() {
  return (
    <main className="aeromed-home">
      {/* HERO */}
      <section className="hero">
        <div className="aeromed-container">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="eyebrow-line" />A new approach to medical
              logistics
            </p>

            <h1>
              Healthcare,
              <br />
              beyond <span>distance.</span>
            </h1>

            <p className="hero-description">
              A smarter approach to moving essential medical supplies,
              connecting healthcare facilities, and reaching communities through
              aerial logistics.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="/solutions">
                Explore Our Vision <span>↗</span>
              </a>
              <a className="button button-outline" href="/partners">
                Partner With AeroMed
              </a>
            </div>

            <p className="concept-note">
              <span />
              Concept Stage
              <span className="note-dot">·</span>
              Not an Operational Service
            </p>
          </div>
        </div>

        <div className="hero-image-credit">
          Imagining the future of medical logistics
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="brand-story-section">
        <div className="aeromed-container">
          <div className="brand-story-top">
            <div className="brand-story-content">
              <p className="eyebrow">
                <span className="eyebrow-line" />
                Why AeroMed Exists
              </p>

              <h2>
                Essential medical supplies don&apos;t move easily.
                <br />
                <span>Distance makes it harder.</span>
              </h2>

              <p className="brand-story-intro">
                Time-sensitive medical supplies — blood units, laboratory
                samples, emergency medicines and critical equipment — can be
                difficult to move between hospitals, laboratories, blood banks
                and remote healthcare facilities. Every delay can matter.
                AeroMed exists to explore a smarter, connected approach to that
                problem.
              </p>
            </div>

            <div className="brand-story-image-wrapper">
              <div className="brand-story-image-label">
                Aerospace precision. Clinical care.
              </div>
              <img
                src="/aeromed-pod-dark.png"
                alt="AeroMed exploring medical logistics"
              />
            </div>
          </div>

          <div className="brand-story-cards">
            <div className="story-card">
              <div className="story-card-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 4v16m8-8H4" strokeLinecap="round" />
                </svg>
              </div>
              <div className="story-card-text">
                <span className="story-card-number">01</span>
                <h3>Critical Supplies</h3>
                <p>
                  Planned delivery of eligible emergency medical supplies where
                  speed matters most.
                </p>
              </div>
            </div>

            <div className="story-card">
              <div className="story-card-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="3" />
                  <circle cx="5" cy="5" r="2" />
                  <circle cx="19" cy="19" r="2" />
                  <path d="M7 7l3 3m4 4l3 3" />
                </svg>
              </div>
              <div className="story-card-text">
                <span className="story-card-number">02</span>
                <h3>Healthcare Connectivity</h3>
                <p>Connecting hospitals, laboratories and distribution hubs.</p>
              </div>
            </div>

            <div className="story-card">
              <div className="story-card-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="story-card-text">
                <span className="story-card-number">03</span>
                <h3>Last-Mile Access</h3>
                <p>Supporting hard-to-reach healthcare locations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="founder-section">
        <div className="aeromed-container">
          <div className="founder-container">
            <div className="founder-image-wrapper">
              <img src="/mavion-building.png" alt="Mavion Aerospace Building" />
            </div>

            <div className="founder-content-wrapper">
              <div className="founder-content">
                <p className="eyebrow founder-eyebrow">
                  <span className="eyebrow-line" />
                  Who Is Behind AeroMed
                </p>

                <h2>
                  Built by <span>Mavion Aerospace.</span>
                </h2>

                <p>
                  AeroMed is an initiative by Mavion Aerospace — a drone
                  manufacturing company that designs, manufactures and deploys
                  intelligent UAV systems. Mavion&apos;s platforms deliver
                  real-time insights, automation and operational efficiency for
                  some of the world&apos;s most demanding industries.
                </p>

                <p>
                  AeroMed applies that aerospace and UAV expertise to a new
                  question: how could connected aerial systems support a more
                  accessible healthcare future?
                </p>

                <a href="/about" className="text-link">
                  Discover Our Vision <span>↗</span>
                </a>
              </div>

              <div className="founder-stats">
                <div className="founder-stat">
                  <div className="founder-stat-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="4" y="4" width="16" height="16" rx="1" />
                      <path d="M9 9h1.5M13.5 9H15M9 13h1.5M13.5 13H15M9 17h1.5M13.5 17H15" />
                    </svg>
                  </div>
                  <div className="founder-stat-text">
                    <span className="founder-stat-label">Parent Company</span>
                    <span className="founder-stat-value">Mavion Aerospace</span>
                  </div>
                </div>

                <div className="founder-stat">
                  <div className="founder-stat-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
                      <path
                        d="M6.34 6.34l2.83 2.83M14.83 14.83l2.83 2.83M6.34 17.66l2.83-2.83M14.83 9.17l2.83-2.83"
                        opacity="0.4"
                      />
                    </svg>
                  </div>
                  <div className="founder-stat-text">
                    <span className="founder-stat-label">Focus</span>
                    <span className="founder-stat-value">
                      Intelligent UAV Systems
                    </span>
                  </div>
                </div>

                <div className="founder-stat">
                  <div className="founder-stat-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 19l4-4m-4 4l-4-4m4 4v-6" />
                      <path d="M12 2l6 6-6 6-6-6 6-6z" />
                    </svg>
                  </div>
                  <div className="founder-stat-text">
                    <span className="founder-stat-label">Initiative</span>
                    <span className="founder-stat-value">
                      AeroMed · Concept Stage
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY CAPABILITIES */}
      <section className="feature-section">
        <div className="aeromed-container">
          <div className="feature-section-header">
            <p className="eyebrow feature-eyebrow">
              <span className="eyebrow-line" />
              AEROMED VISION
            </p>
            <h2 className="feature-main-title">Key Capabilities</h2>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-card-top">
                  <div className="feature-icon-wrapper">{feature.icon}</div>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION + CTA */}
      <section className="mission-cta-wrapper">
        <div className="aeromed-container">
          <div className="mission-cta-inner">
            <div className="mission-content">
              <p className="eyebrow mission-eyebrow">
                <span className="eyebrow-line" />
                THE IDEA BEHIND AEROMED
              </p>

              <h2>
                Moving what matters most.
                <br />
                <span>Rethinking how healthcare connects.</span>
              </h2>

              <p className="mission-description">
                AeroMed is a developing initiative by Mavion Aerospace,
                exploring how aerial technology and connected logistics could
                contribute to a more accessible healthcare future.
              </p>

              <a href="/about" className="text-link mission-link">
                Discover Our Vision <span>↗</span>
              </a>
            </div>

            <div className="cta-card">
              <p className="eyebrow cta-eyebrow">
                <span className="eyebrow-line" />
                BUILT THROUGH COLLABORATION
              </p>

              <h2>Let&apos;s bring healthcare closer.</h2>

              <p>
                We welcome conversations with healthcare organisations,
                laboratories, medical logistics providers and technology
                partners who share this vision.
              </p>

              <a className="button-cta" href="/partners">
                Start a Conversation <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const features = [
  {
    number: "01",
    icon: (
      // New Drone Icon
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 4h4v4H4zM16 4h4v4h-4zM4 16h4v4H4zM16 16h4v4h-4z" />
        <path d="M8 8l3 3m5-3l-3 3m-5 5l3-3m5 3l-3-3" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    title: "Healthcare Logistics",
    description:
      "Exploring connected ways to move essential medical materials.",
  },
  {
    number: "02",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Aerial Delivery",
    description: "Investigating time-sensitive medical transport.",
  },
  {
    number: "03",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M12 11v6M9 14h6" />
      </svg>
    ),
    title: "Medical Technology",
    description: "Exploring secure cargo systems.",
  },
  {
    number: "04",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
        <circle cx="19" cy="19" r="2" />
        <path d="M12 7v4M12 11l-5 6M12 11l5 6M7 19h10" />
      </svg>
    ),
    title: "Connected Communities",
    description: "Envisioning fewer barriers to healthcare access.",
  },
];
