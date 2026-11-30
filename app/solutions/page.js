import Link from "next/link";
import "./solutions.css";

const solutions = [
  {
    number: "01",
    title: "Medical Sample\nTransport",
    description: "Diagnostic samples and laboratory logistics.",
    image: "/sam1.png",
    alt: "Gloved hands handling a diagnostic sample tube",
  },
  {
    number: "02",
    title: "Medical Supply\nDelivery",
    description: "Eligible medicines, vaccines, and essential supplies.",
    image: "/same2.png",
    alt: "Medical supplies and vials beside a medical transport case",
  },
  {
    number: "03",
    title: "Blood Bank\nConnectivity",
    description: "Inter-facility logistics for approved blood products.",
    image: "/sam3.png",
    alt: "Blood products in a clinical storage environment",
  },
  {
    number: "04",
    title: "Remote Healthcare\nAccess",
    description: "Connecting remote facilities with healthcare networks.",
    image: "/sam4.png",
    alt: "Remote healthcare facility in a mountain landscape",
  },
];

const advantages = [
  {
    icon: "shield",
    title: "Secure medical cargo handling",
    description: "Maintaining the highest standards of safety and integrity.",
  },
  {
    icon: "target",
    title: "Mission planning and flight monitoring",
    description:
      "Optimised routes, real-time oversight, and operational control.",
  },
  {
    icon: "temperature",
    title: "Temperature and shipment traceability, where supported",
    description:
      "Designed around the right conditions, from takeoff to delivery.",
  },
  {
    icon: "network",
    title: "Scalable hub-to-hub logistics infrastructure",
    description: "Built for growing networks and evolving healthcare needs.",
  },
];

function AdvantageIcon({ type }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.3",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (type === "shield") {
    return (
      <svg {...common}>
        <path d="M12 2 20 5v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5l8-3Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </svg>
    );
  }

  if (type === "target") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v3M12 20v3M1 12h3M20 12h3" />
      </svg>
    );
  }

  if (type === "temperature") {
    return (
      <svg {...common}>
        <path d="M14 14.8V5a3 3 0 0 0-6 0v9.8a5 5 0 1 0 6 0Z" />
        <path d="M11 8v9" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <circle cx="12" cy="13" r="2" />
      <path d="m11 7-5 9M13 7l5 9M7 18h10M12 7v4" />
    </svg>
  );
}

export default function SolutionsPage() {
  return (
    <main className="solutions-page">
      {/* HERO SECTION */}
      <section className="solutions-hero-container">
        <div className="aeromed-container solutions-content-wrapper">
          <div className="solutions-hero-copy">
            <p className="solutions-eyebrow">
              <span className="eyebrow-line" /> OUR SOLUTIONS{" "}
              <span className="eyebrow-line-right" />
            </p>
            <h1>
              Designed around
              <br />
              healthcare operations.
            </h1>
            <p className="solutions-hero-description">
              AeroMed is exploring integrated aerial and ground logistics
              concepts to move essential medical supplies, connect healthcare
              facilities, and expand access to critical care.
            </p>
            <a className="solutions-text-link" href="#solution-areas">
              Explore All Solutions <span>→</span>
            </a>
          </div>

          <div className="solutions-cards-section" id="solution-areas">
            <div className="solutions-cards-grid">
              {solutions.map((solution) => (
                <article className="solutions-card" key={solution.number}>
                  <img
                    src={solution.image}
                    alt={solution.alt}
                    className="solutions-card-bg"
                  />

                  <div className="solutions-card-content">
                    <span className="solutions-card-number">
                      {solution.number}
                    </span>

                    <h2>
                      {solution.title.split("\n").map((line) => (
                        <span key={line}>
                          {line}
                          <br />
                        </span>
                      ))}
                    </h2>

                    <p className="solutions-card-description">
                      {solution.description}
                    </p>

                    <div className="solutions-card-bottom">
                      <div className="solutions-card-arrow" aria-hidden="true">
                        →
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AEROMED ADVANTAGE SECTION */}
      <section className="solutions-advantage">
        <div className="advantage-bg-wrapper">
          <img src="/solutions-ad.png" alt="Advantage Background" />
        </div>

        <div className="advantage-orbit" />

        <div className="aeromed-container">
          <div className="solutions-advantage-inner">
            <div className="solutions-advantage-intro">
              <p className="solutions-eyebrow">
                THE AEROMED ADVANTAGE
                <span className="eyebrow-line" />
              </p>

              <h2>
                Purpose-built for
                <br />
                the <span className="advantage-highlight">journey.</span>
              </h2>

              <p className="advantage-description">
                Our concepts combine aerospace-grade engineering with
                healthcare-grade reliability, with a focus on the safe,
                efficient, and traceable movement of critical medical supplies.
              </p>

              <Link className="solutions-text-link" href="/technology">
                Learn About Our Technology <span>→</span>
              </Link>
            </div>

            <div className="solutions-advantage-grid">
              {advantages.map((item) => (
                <div className="solutions-advantage-item" key={item.title}>
                  <div className="solutions-advantage-icon">
                    <AdvantageIcon type={item.icon} />
                  </div>

                  <div className="advantage-card-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <div className="advantage-card-footer">
                    <span className="footer-line"></span>
                    <span className="advantage-card-plus">+</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONNECTED HEALTHCARE NETWORK / CTA */}
      <section className="healthcare-network-banner">
        <div className="aeromed-container healthcare-network-inner">
          <div className="healthcare-network-copy">
            <p className="network-eyebrow">
              <span className="eyebrow-line" /> LET'S BRING HEALTHCARE CLOSER
            </p>

            <h2>
              Together, we can build a more connected and accessible{" "}
              <span className="highlight-text">healthcare future.</span>
            </h2>

            <Link className="network-button" href="/partners">
              Partner With Us <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
