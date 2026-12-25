"use client";

import { useEffect, useState } from "react";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { navItems, schoolInfo } from "@/data/schoolData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="vv-header-fixed">
        {/* Top bar — hides smoothly on scroll */}
        <div className={`vv-topbar d-none d-lg-block ${scrolled ? "hidden" : ""}`}>
          <div className="container d-flex justify-content-between align-items-center">
            <a
              href={schoolInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="d-inline-flex align-items-center gap-1"
            >
              <MapPin size={12} />
              <span>
                {schoolInfo.address} • CBSE {schoolInfo.affiliationCode}
              </span>
            </a>
            <div className="d-flex align-items-center gap-4">
              <a
                href={schoolInfo.phoneHref}
                className="d-inline-flex align-items-center gap-1 fw-bold"
              >
                <Phone size={12} />
                <span>{schoolInfo.phone}</span>
              </a>
              <a
                href={schoolInfo.emailHref}
                className="d-inline-flex align-items-center gap-1"
              >
                <Mail size={12} />
                <span>{schoolInfo.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Stationed 3 - 6 - 3 Navbar */}
        <nav className="vv-navbar-main" aria-label="Primary navigation">
          <div className="container">
            <div className="row align-items-center g-2">
              {/* Left 3 grids: Vani Vidyalaya full logo */}
              <div className="col-8 col-lg-3">
                <a
                  href="#hero"
                  className="d-inline-flex align-items-center"
                  onClick={() => setMenuOpen(false)}
                >
                  <img
                    src={schoolInfo.logo}
                    alt="Vani Vidyalaya Senior Secondary & Junior College"
                    className="vv-nav-logo-left"
                  />
                </a>
              </div>

              {/* Center 6 grids: Nav Links (Desktop) */}
              <div className="col-lg-6 d-none d-lg-flex justify-content-center">
                <ul className="navbar-nav flex-row align-items-center gap-1">
                  {navItems.map((item) => (
                    <li className="nav-item" key={item.label}>
                      <a href={item.href} className="nav-link vv-nav-link">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right 3 grids: MGI logo linking to mat.org.in (NO Apply Now button) */}
              <div className="col-lg-3 d-none d-lg-flex justify-content-end">
                <a
                  href={schoolInfo.mgiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Meenakshi Group of Institutions — mat.org.in"
                >
                  <img
                    src={schoolInfo.mgiLogo}
                    alt="Meenakshi Group of Institutions"
                    className="vv-nav-logo-mgi"
                  />
                </a>
              </div>

              {/* Mobile Menu Toggle */}
              <div className="col-4 d-flex d-lg-none justify-content-end">
                <button
                  type="button"
                  className="vv-toggler"
                  aria-label="Toggle navigation menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((prev) => !prev)}
                >
                  {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>

            {/* Mobile Expanded Drawer */}
            {menuOpen && (
              <div className="vv-mobile-drawer d-lg-none">
                <ul className="navbar-nav mb-3">
                  {navItems.map((item) => (
                    <li className="nav-item" key={item.label}>
                      <a
                        href={item.href}
                        className="nav-link vv-nav-link"
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="d-flex align-items-center justify-content-between pt-2 border-top">
                  <a
                    href={schoolInfo.mgiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={schoolInfo.mgiLogo}
                      alt="Meenakshi Group of Institutions"
                      style={{ maxHeight: 38, objectFit: "contain" }}
                    />
                  </a>
                  <a href={schoolInfo.phoneHref} className="small fw-bold" style={{ color: "#d3701d" }}>
                    {schoolInfo.phone}
                  </a>
                </div>
              </div>
            )}
          </div>
        </nav>
      </header>

      {/* Spacer for fixed stationed navbar */}
      <div className="vv-header-spacer" aria-hidden="true" />
    </>
  );
}
