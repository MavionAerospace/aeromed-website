/* --- Base Styles (Desktop) --- */
.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  position: relative;
  z-index: 50;
}

.main-nav {
  display: flex;
  gap: 2rem;
}

.main-nav a {
  text-decoration: none;
  color: inherit;
  font-weight: 500;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 0.05em;
}

.header-contact {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: inherit;
  font-weight: 600;
}

/* Hide hamburger on desktop */
.menu-toggle {
  display: none;
}

/* --- Mobile Styles (Screens smaller than 900px) --- */
@media (max-width: 900px) {
  .site-header {
    padding: 1rem 1.5rem;
  }

  /* Show Hamburger Button */
  .menu-toggle {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 30px;
    height: 21px;
    background: transparent;
    border: none;
    cursor: pointer;
    z-index: 100;
  }

  .menu-toggle .bar {
    width: 100%;
    height: 2px;
    background-color: #000; /* Change to white if your background is dark */
    transition: all 0.3s ease;
  }

  /* Hamburger Animation to 'X' */
  .menu-toggle.is-active .bar:nth-child(1) {
    transform: translateY(9px) rotate(45deg);
  }
  .menu-toggle.is-active .bar:nth-child(2) {
    opacity: 0;
  }
  .menu-toggle.is-active .bar:nth-child(3) {
    transform: translateY(-9px) rotate(-45deg);
  }

  /* Mobile Menu Container */
  .nav-wrapper {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background-color: #fff; /* Match your site background */
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    box-shadow: 0 10px 15px rgba(0,0,0,0.1);
    
    /* Hidden by default */
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s ease-in-out;
    z-index: 90;
  }

  /* Show Menu when open */
  .nav-wrapper.open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  /* Stack links vertically on mobile */
  .main-nav {
    flex-direction: column;
    gap: 1.5rem;
    align-items: flex-start;
  }

  .main-nav a {
    font-size: 1.1rem;
  }
}
