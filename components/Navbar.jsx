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

      {/* Navigation */}
      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Partner Button */}
      <Link className="header-contact" href="/partners">
        Partner With Us <span>↗</span>
      </Link>
    </header>
  );
}
