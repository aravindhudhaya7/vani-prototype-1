"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { navItems, schoolInfo } from "@/data/schoolData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#foundations");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for gliding pill indicator
  useEffect(() => {
    const ids = navItems.map((n) => n.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`vv-header-fixed ${scrolled ? "scrolled" : ""}`}>
        {/* Top Heritage Contact Bar — hides smoothly on scroll */}
        <div className={`vv-topbar d-none d-lg-block ${scrolled ? "hidden" : ""}`}>
          <div className="container d-flex justify-content-between align-items-center gap-3">
            <a
              href={schoolInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="d-inline-flex align-items-center gap-2"
            >
              <MapPin size={12} />
              <span>{schoolInfo.address}</span>
              <span className="vv-topbar-chip">
                CBSE {schoolInfo.affiliationCode}
              </span>
            </a>

            <div className="d-flex align-items-center gap-3">
              <a
                href={schoolInfo.phoneHref}
                className="d-inline-flex align-items-center gap-1 fw-bold"
              >
                <Phone size={12} />
                <span>{schoolInfo.phone}</span>
              </a>
              <span style={{ opacity: 0.45 }}>•</span>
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

        {/* Stationed 3 - 6 - 3 Navbar with Floating Pill Dock */}
        <nav className="vv-navbar-main" aria-label="Primary navigation">
          <div className="container">
            <div className="row align-items-center g-2">
              {/* Left 3 grids: Vani Vidyalaya Logo */}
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

              {/* Center 6 grids: Floating Pill Navigation Dock (Desktop) */}
              <div className="col-lg-6 d-none d-lg-flex justify-content-center">
                <div className="vv-nav-dock" role="menubar">
                  {navItems.map((item) => {
                    const isActive = activeHref === item.href;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setActiveHref(item.href)}
                        className={`vv-nav-dock-link ${isActive ? "active" : ""}`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="vvNavActivePill"
                            className="vv-nav-active-pill"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 32,
                            }}
                          />
                        )}
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Right 3 grids: MGI Logo -> mat.org.in (No Apply Now button) */}
              <div className="col-lg-3 d-none d-lg-flex justify-content-end">
                <a
                  href={schoolInfo.mgiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vv-nav-mgi-wrap"
                  title="Meenakshi Group of Institutions — mat.org.in"
                >
                  <img
                    src={schoolInfo.mgiLogo}
                    alt="Meenakshi Group of Institutions"
                    className="vv-nav-logo-mgi"
                  />
                </a>
              </div>

              {/* Mobile / Tablet Pill Menu Button */}
              <div className="col-4 d-flex d-lg-none justify-content-end">
                <button
                  type="button"
                  className="vv-menu-pill-btn"
                  aria-label="Open navigation sidebar"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen(true)}
                >
                  <Menu size={17} />
                  <span>Menu</span>
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Elite Full-Height Off-Canvas Mobile Sidebar */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="vv-mobile-backdrop d-lg-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              className="vv-mobile-sidebar d-lg-none"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.36, ease: [0.19, 1, 0.22, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              <div className="vv-mobile-sidebar-head">
                <img
                  src={schoolInfo.logo}
                  alt="Vani Vidyalaya"
                  className="vv-mobile-sidebar-logo"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="vv-carousel-btn"
                  aria-label="Close navigation sidebar"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="p-3 d-flex flex-column gap-1">
                {navItems.map((item, idx) => {
                  const isActive = activeHref === item.href;
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      className="vv-mobile-nav-item"
                      style={{
                        backgroundColor: isActive ? "#fdf3ea" : "transparent",
                        color: isActive ? "#b35910" : "#211d1b",
                      }}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.035 * idx, duration: 0.28 }}
                      onClick={() => {
                        setActiveHref(item.href);
                        setMenuOpen(false);
                      }}
                    >
                      <span className="d-inline-flex align-items-center gap-2">
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            backgroundColor: isActive ? "#d3701d" : "#e5d3c2",
                            display: "inline-block",
                          }}
                        />
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight size={17} style={{ color: "#d3701d" }} />
                    </motion.a>
                  );
                })}

                <div className="px-2 pt-3">
                  <a
                    href="#admissions"
                    className="vv-btn-primary w-100"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>Admissions 2027–28</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>

              <div className="vv-mobile-sidebar-foot">
                <a
                  href={schoolInfo.mgiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-inline-block mb-3"
                >
                  <img
                    src={schoolInfo.mgiLogo}
                    alt="Meenakshi Group of Institutions"
                    className="vv-mobile-mgi-logo"
                  />
                </a>

                <div className="d-flex flex-column gap-2 small">
                  <a
                    href={schoolInfo.phoneHref}
                    className="d-flex align-items-center gap-2 fw-bold"
                    style={{ color: "#b35910" }}
                  >
                    <Phone size={14} />
                    <span>{schoolInfo.phone}</span>
                  </a>
                  <a
                    href={schoolInfo.emailHref}
                    className="d-flex align-items-center gap-2 text-secondary"
                  >
                    <Mail size={14} />
                    <span>{schoolInfo.email}</span>
                  </a>
                  <a
                    href={schoolInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-flex align-items-start gap-2 text-secondary"
                  >
                    <MapPin size={14} className="mt-1 flex-shrink-0" />
                    <span>West K.K. Nagar, Chennai – 600 078</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for fixed stationed navbar */}
      <div className="vv-header-spacer" aria-hidden="true" />
    </>
  );
}
