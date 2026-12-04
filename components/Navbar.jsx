"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Technology", href: "/technology" },
  { label: "Healthcare Network", href: "/healthcare-network" },
  { label: "About AeroMed", href: "/about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  // New states for the scroll effect
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // 1. Screen size checker
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1150); 
      if (window.innerWidth >= 1150) setIsOpen(false); 
    };
    
    checkScreenSize(); 
    window.addEventListener("resize", checkScreenSize);

    // 2. Scroll listener logic
    let lastScrollY = window.scrollY;
    let scrollTimeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // If we are at the very top, always show and remove background
      if (currentScrollY <= 10) {
        setIsVisible(true);
        setIsScrolled(false);
      } else {
        // User is scrolling down
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } 
        // User is scrolling up
        else {
          setIsVisible(true);
        }
        // Add solid background once they scroll past the top
        setIsScrolled(true);
      }

      // 3. Stopped scrolling logic
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsVisible(true);
      }, 1500); // 1500ms = 1.5 seconds after stopping

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener("resize", checkScreenSize);
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <style jsx>{`
        /* --- BASE DESKTOP STYLES --- */
        .site-header {
          min-height: 100px;
          padding: 20px 4%; 
          display: flex;
          align-items: center;
          justify-content: space-between;
          
          /* FIXED POSITIONING */
          position: fixed; 
          top: 0;
          left: 0;
          width: 100%;
          z-index: 9999; 
          
          /* Background transitions */
          background: transparent; 
          transition: transform 0.4s ease, background 0.4s ease, box-shadow 0.4s ease;
        }

        /* Solid background when scrolled down */
        .site-header.scrolled {
          background: #f4efe9; 
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
        }

        /* Solid background when mobile menu is open */
        .site-header.mobile-open {
          background: #f4efe9 !important; 
        }

        /* Hide/Show Navbar based on scroll */
        .site-header.hidden {
          transform: translateY(-100%);
        }

        .brand {
          flex-shrink: 0;
          display: flex;
          align-items: center;
        }

        .brand-logo {
          width: 160px; 
          height: 75px;
          object-fit: contain;
        }

        .desktop-nav-group {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .main-nav {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .main-nav a,
        .header-contact {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.09em;
          white-space: nowrap;
        }

        .main-nav a {
          position: relative;
          padding: 10px 0;
          color: var(--charcoal, #111); 
          font-weight: 600; 
          transition: color 0.2s ease;
          text-decoration: none;
        }

        .main-nav a:hover,
        .main-nav a.active {
          color: var(--charcoal, #111);
        }

        .main-nav a.active::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 22px;
          height: 2px;
          background: var(--copper, #f47b20);
        }

        .header-contact {
          color: var(--charcoal, #111);
          border-left: 1px solid var(--copper, #f47b20);
          padding: 8px 0 8px 18px;
          text-decoration: none;
          display: flex;
          align-items: center;
        }

        .header-contact span {
          color: var(--copper, #f47b20);
          margin-left: 5px;
        }

        /* --- MOBILE STYLES --- */
        @media (max-width: 1150px) {
          .site-header {
            min-height: 80px;
            padding: 16px 5%;
          }

          .brand-logo {
            width: 130px;
            height: 55px;
          }

          .menu-toggle {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            width: 28px;
            height: 20px;
            background: transparent;
            border: none;
            padding: 0;
            cursor: pointer;
            z-index: 10000; 
          }

          .menu-toggle .bar {
            width: 100%;
            height: 2px;
            background-color: var(--charcoal, #111);
            transition: transform 0.3s ease, opacity 0.3s ease;
          }

          .menu-toggle.is-active .bar:nth-child(1) {
            transform: translateY(9px) rotate(45deg);
          }
          .menu-toggle.is-active .bar:nth-child(2) {
            opacity: 0;
          }
          .menu-toggle.is-active .bar:nth-child(3) {
            transform: translateY(-9px) rotate(-45deg);
          }

          .mobile-nav-wrapper {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: #f4efe9; 
            padding: 24px 5% 32px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
            box-shadow: 0 12px 20px rgba(0, 0, 0, 0.08);
            opacity: 0;
            visibility: hidden;
            transform: translateY(-8px);
            transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s;
            z-index: 9998;
          }

          .mobile-nav-wrapper.open {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
          }

          .main-nav {
            flex-direction: column;
            align-items: flex-start;
            width: 100%;
            gap: 0;
          }

          .main-nav a {
            font-size: 12px;
            padding: 14px 0;
            width: 100%;
            border-bottom: 1px solid rgba(0, 0, 0, 0.06);
            color: #111;
          }

          .main-nav a.active::after {
            bottom: 10px;
          }

          .header-contact {
            border-left: none;
            border-top: 1px solid var(--copper, #f47b20);
            padding: 16px 0 0;
            width: 100%;
            font-size: 12px;
            justify-content: flex-start;
            color: #111;
          }
        }
      `}</style>

      <header 
        className={`site-header transparent-header 
          ${isOpen ? "mobile-open" : ""} 
          ${isScrolled ? "scrolled" : ""} 
          ${!isVisible && !isOpen ? "hidden" : ""}
        `}
      >
        <Link className="brand" href="/" aria-label="AeroMed home">
          <Image
            src="/logo1.png"
            alt="AeroMed Logo"
            width={180}
            height={50}
            priority
            className="brand-logo"
          />
        </Link>

        {!isMobile && (
          <div className="desktop-nav-group">
            <nav className="main-nav" aria-label="Main navigation">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link className="header-contact" href="/partners">
              Partner With Us <span>↗</span>
            </Link>
          </div>
        )}

        {isMobile && (
          <>
            <button
              className={`menu-toggle ${isOpen ? "is-active" : ""}`}
              onClick={toggleMenu}
              aria-label="Toggle navigation"
            >
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </button>

            <div className={`mobile-nav-wrapper ${isOpen ? "open" : ""}`}>
              <nav className="main-nav" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link
                className="header-contact"
                href="/partners"
                onClick={() => setIsOpen(false)}
              >
                Partner With Us <span>↗</span>
              </Link>
            </div>
          </>
        )}
      </header>
    </>
  );
}
