import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Technology", href: "/technology" },
  { label: "Healthcare Network", href: "/healthcare-network" },
  { label: "About AeroMed", href: "/about" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      {/* Top Bar: Logo | Nav | Socials */}
      <div className="footer-top">
        
        {/* 1. Logo */}
        <Link className="footer-logo" href="/">
          <Image 
            src="/logo.jpg" 
            alt="AeroMed Logo" 
            width={500} 
            height={80} 
            style={{ objectFit: "contain", objectPosition: "left" }}
          />
        </Link>

        {/* 2. Main Navigation */}
        <nav className="footer-main-nav" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* 3. Social Icons */}
        <div className="footer-socials">
          {/* LinkedIn */}
          <a href="https://www.linkedin.com/company/mavion-aerospace/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
          {/* X (Twitter) */}
          <a href="https://x.com/MavionAero?t=50nlC2ELG5aIaV45pjoyFQ&s=09" aria-label="X" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a href="https://www.facebook.com/people/Mavion-Aerospace/61577829994482/?rdid=w1myREOIpIaBF9Tu&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F193UcFhW4J" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
           {/* Instagram */}
          <a href="https://www.instagram.com/mavion_aerospace?igsh=MTBneGN4bnFmejF0Mg%3D%3D" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom Bar: Copyright | Legal Links */}
      <div className="footer-bottom">
        <p className="footer-copyright">
          Copyright © Mavion Aerospace 2026. All rights reserved
        </p>

        <div className="footer-legal-links">
          {legalLinks.map((link, index) => (
            <span key={link.label}>
              <Link href={link.href}>{link.label}</Link>
              {index !== legalLinks.length - 1 && <span className="legal-divider">|</span>}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}