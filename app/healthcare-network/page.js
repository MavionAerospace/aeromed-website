"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import "./network.css";

const networkCards = [
  { id: "01", title: "Healthcare Facilities", img: "/network-1.png" },
  { id: "02", title: "Diagnostic & Blood Banks", img: "/network-2.png" },
  { id: "03", title: "Logistics Partners", img: "/network-3.png" },
  { id: "04", title: "Digital Coordination", img: "/tech-traceability.png" },
  { id: "05", title: "Remote Healthcare Access", img: "/network-5.png" },
  { id: "06", title: "Safety & Validation", img: "/solutions.png" },
];

export default function NetworkPage() {
  const [isHovered, setIsHovered] = useState(false);
  const totalItems = networkCards.length;
  const angle = 360 / totalItems;

  // --- MOBILE AUTO-SCROLL REFS ---
  const mobileCarouselRef = useRef(null);
  const animationFrameId = useRef(null);
  const isUserInteracting = useRef(false);
  const lastScrollLeft = useRef(0);

  useEffect(() => {
    const carousel = mobileCarouselRef.current;
    if (!carousel) return;

    const scrollSpeed = 0.8; // Adjust for faster/slower movement

    const autoScroll = () => {
      if (!carousel || isUserInteracting.current) {
        animationFrameId.current = requestAnimationFrame(autoScroll);
        return;
      }

      // If we reached the end, loop back seamlessly
      if (
        carousel.scrollLeft + carousel.clientWidth >=
        carousel.scrollWidth - 2
      ) {
        carousel.scrollTo({ left: 0, behavior: "instant" });
        lastScrollLeft.current = 0;
      } else {
        carousel.scrollLeft += scrollSpeed;
      }

      // Detect if scroll actually happened (prevents infinite shaking if blocked)
      if (Math.abs(carousel.scrollLeft - lastScrollLeft.current) < 0.1) {
        // If it's stuck, stop trying to auto-scroll to avoid shaking
        isUserInteracting.current = true;
      } else {
        lastScrollLeft.current = carousel.scrollLeft;
      }

      animationFrameId.current = requestAnimationFrame(autoScroll);
    };

    const handleInteractionStart = () => {
      isUserInteracting.current = true;
    };

    const handleInteractionEnd = () => {
      // Resume auto-scroll after 1.5s of no interaction
      setTimeout(() => {
        isUserInteracting.current = false;
      }, 1500);
    };

    // Start the loop
    animationFrameId.current = requestAnimationFrame(autoScroll);

    // Add event listeners for user interaction
    carousel.addEventListener("touchstart", handleInteractionStart, {
      passive: true,
    });
    carousel.addEventListener("touchend", handleInteractionEnd, {
      passive: true,
    });
    carousel.addEventListener("mousedown", handleInteractionStart);
    carousel.addEventListener("mouseup", handleInteractionEnd);
    carousel.addEventListener("mouseleave", handleInteractionEnd);
    carousel.addEventListener("wheel", handleInteractionStart, {
      passive: true,
    });
    carousel.addEventListener("wheel", handleInteractionEnd, { passive: true });

    return () => {
      if (animationFrameId.current)
        cancelAnimationFrame(animationFrameId.current);
      carousel.removeEventListener("touchstart", handleInteractionStart);
      carousel.removeEventListener("touchend", handleInteractionEnd);
      carousel.removeEventListener("mousedown", handleInteractionStart);
      carousel.removeEventListener("mouseup", handleInteractionEnd);
      carousel.removeEventListener("mouseleave", handleInteractionEnd);
      carousel.removeEventListener("wheel", handleInteractionStart);
      carousel.removeEventListener("wheel", handleInteractionEnd);
    };
  }, []);

  return (
    <main className="network-page">
      {/* 1. CINEMATIC HERO */}
      <section className="network-hero">
        <div className="network-hero-bg"></div>

        <div className="aeromed-container network-hero-inner">
          <div className="network-hero-copy">
            <p className="solutions-eyebrow">
              <span /> HEALTHCARE NETWORK
            </p>
            <h1>
              Stronger networks.
              <br />
              <span>Greater reach.</span>
            </h1>
            <p className="network-hero-desc">
              We're exploring how a connected network of healthcare facilities,
              logistics partners and technology systems could help essential
              medical resources reach the right place, at the right time.
            </p>
            <a href="#network-overview" className="btn-dark">
              Explore our network <span>↗</span>
            </a>
          </div>

          {/* Desktop: 3D coverflow wheel */}
          <div
            className="network-hero-carousel-container desktop-only-carousel"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <motion.div
              className="network-coverflow-wheel"
              animate={{ rotateY: 360 }}
              transition={{
                repeat: Infinity,
                ease: "linear",
                duration: 25,
                ...(isHovered && { duration: 0 }),
              }}
            >
              {networkCards.map((card, index) => {
                const cardRotation = index * angle;

                return (
                  <div
                    key={index}
                    className="coverflow-card-wrapper"
                    style={{
                      transform: `rotateY(${cardRotation}deg) translateZ(320px)`,
                    }}
                  >
                    <div className="coverflow-card-inner">
                      <img src={card.img} alt={card.title} />
                      <div className="coverflow-card-content">
                        <span className="coverflow-card-id">{card.id}.</span>
                        <h3>{card.title}</h3>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Mobile: auto-scrolling swipe carousel */}
          <div className="network-hero-mobile-cards-wrapper">
            <div className="network-hero-mobile-cards" ref={mobileCarouselRef}>
              {networkCards.map((card, index) => (
                <div className="mobile-card" key={index}>
                  <div className="coverflow-card-inner">
                    <img src={card.img} alt={card.title} />
                    <div className="coverflow-card-content">
                      <span className="coverflow-card-id">{card.id}.</span>
                      <h3>{card.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ICON STRIP */}
      <section className="network-icon-strip">
        <div className="aeromed-container">
          <div className="icon-strip-inner">
            <div className="strip-item">
              <div className="strip-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M3 21h18M3 10h18M5 6h14M4 10v11m16-11v11M9 14h6v7H9z" />
                </svg>
              </div>
              <div className="strip-text">
                <h3>Healthcare facilities</h3>
                <p>
                  Hospitals, clinics and care centres across urban and remote
                  regions.
                </p>
              </div>
            </div>
            <div className="strip-item">
              <div className="strip-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm14 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                </svg>
              </div>
              <div className="strip-text">
                <h3>Logistics partners</h3>
                <p>Specialised transport and supply chain providers.</p>
              </div>
            </div>
            <div className="strip-item">
              <div className="strip-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.59 13.51l6.83 3.98m-.01-10.98L8.59 10.49" />
                </svg>
              </div>
              <div className="strip-text">
                <h3>Digital coordination</h3>
                <p>Real-time information and route planning.</p>
              </div>
            </div>
            <div className="strip-item">
              <div className="strip-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm14 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="strip-text">
                <h3>Communities</h3>
                <p>Healthier people and stronger systems.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NETWORK OVERVIEW (MAP) */}
      <section id="network-overview" className="network-map-section">
        <div className="aeromed-container">
          <div className="network-map-inner">
            <div className="map-copy">
              <p className="solutions-eyebrow">
                <span /> NETWORK OVERVIEW
              </p>
              <h2>
                A more connected
                <br />
                healthcare <span>ecosystem.</span>
              </h2>
              <p>
                Our healthcare network brings together key partners, facilities
                and systems to support the movement of medical samples, supplies
                and other essential resources.
              </p>
            </div>

            <div className="map-visual-container">
              <div className="map-background-real"></div>

              <svg
                className="map-routes"
                viewBox="0 0 800 400"
                preserveAspectRatio="xMidYMid meet"
              >
                <path
                  d="M150 200 Q 250 100 400 150 T 650 100"
                  className="route-line"
                />
                <path
                  d="M150 200 Q 300 300 450 250 T 700 300"
                  className="route-line"
                />
                <path d="M400 150 Q 500 200 650 100" className="route-line" />
                <path d="M450 250 Q 550 150 700 300" className="route-line" />
                <circle cx="150" cy="200" r="5" className="marker-solid" />
                <circle cx="400" cy="150" r="5" className="marker-solid" />
                <circle cx="450" cy="250" r="5" className="marker-solid" />
                <circle cx="650" cy="100" r="4" className="marker-ring" />
                <circle cx="700" cy="300" r="4" className="marker-ring" />
              </svg>

              <div className="map-legend">
                <div className="legend-item">
                  <span className="legend-dot solid"></span>
                  <span>Healthcare facility</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot ring"></span>
                  <span>Logistics partner</span>
                </div>
                <div className="legend-item">
                  <span className="legend-dot hub"></span>
                  <span>Regional hub</span>
                </div>
                <div className="legend-item">
                  <span className="legend-line"></span>
                  <span>Connection route</span>
                </div>
              </div>

              <div className="map-disclaimer">
                Illustrative network concept. Actual routes subject to
                validation.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KEY BENEFITS */}
      <section className="network-benefits">
        <div className="benefits-image">
          <img src="/lab-tech.png" alt="Scientist holding a medical sample" />
        </div>
        <div className="benefits-content">
          <p className="solutions-eyebrow">
            <span /> KEY BENEFITS
          </p>
          <h2>
            Built for real-world
            <br />
            healthcare <span>needs.</span>
          </h2>

          <div className="benefits-grid">
            <div className="benefit-item">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <h4>Faster access</h4>
              <p>
                Reducing delays in the movement of time-sensitive medical
                resources.
              </p>
            </div>
            <div className="benefit-item">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <h4>Greater resilience</h4>
              <p>
                Supporting essential supply chains, even in challenging
                conditions.
              </p>
            </div>
            <div className="benefit-item">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="M8.59 13.51l6.83 3.98m-.01-10.98L8.59 10.49" />
              </svg>
              <h4>Improved coordination</h4>
              <p>Linking facilities, partners and information systems.</p>
            </div>
            <div className="benefit-item">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <h4>Better health outcomes</h4>
              <p>
                Helping communities and healthcare teams deliver care, further
                and sooner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PARTNERS */}
      <section className="network-partners">
        <div className="partners-image">
          <img src="/lanscape-village.png" alt="Remote village landscape" />
        </div>
        <div className="partners-content">
          <p className="solutions-eyebrow">
            <span /> OUR PARTNERS
          </p>
          <h2>
            Creating impact, <span>together.</span>
          </h2>
          <p>
            We work with healthcare organisations, logistics providers,
            technology partners and local communities to explore what's
            possible—today and in the future.
          </p>
          <a href="/partners" className="text-link">
            Become a partner <span>↗</span>
          </a>
        </div>
        <div className="partners-stats">
          <div className="stat-item">
            <h3>50+</h3>
            <p>Potential partner types</p>
          </div>
          <div className="stat-item">
            <h3>100+</h3>
            <p>Facilities (exploration scope)</p>
          </div>
          <div className="stat-item">
            <h3>Global</h3>
            <p>Focus on underserved regions</p>
          </div>
        </div>
      </section>

      {/* 6. CTA BANNER */}
      <section className="network-cta-banner">
        <div className="aeromed-container">
          <div className="cta-banner-inner">
            <div className="cta-copy">
              <p className="solutions-eyebrow">
                <span /> LET'S BUILD TOGETHER
              </p>
              <h2>
                A healthier tomorrow
                <br />
                needs a connected network.
              </h2>
            </div>
            <div className="cta-action">
              <p>
                We welcome conversations with healthcare organisations,
                logistics specialists, researchers and potential technology
                partners.
              </p>
              <Link href="/partners" className="btn-dark-cta">
                Get in touch <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
