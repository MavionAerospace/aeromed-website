"use client";

import { useState } from "react";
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

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="site-header transparent-header">
      {/* Logo Image */}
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

      {/* Hamburger Button (Visible only on Mobile) */}
      <button
        className={`menu-toggle ${isOpen ? "is-active" : ""}`}
        onClick={toggleMenu}
        aria-label="Toggle navigation"
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      {/* Navigation Wrapper */}
      <div className={`nav-wrapper ${isOpen ? "open" : ""}`}>
        <nav className="main-nav" aria-label="Main navigation">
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
    </header>
  );
}
