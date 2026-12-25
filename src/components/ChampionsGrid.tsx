"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { sportsSlides } from "@/data/schoolData";

export default function ChampionsGrid() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = sportsSlides[activeIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sportsSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? sportsSlides.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i + 1) % sportsSlides.length);

  return (
    <section
      id="champions"
      className="vv-sports-soft vv-section"
    >
      <div className="container">
        <div className="row g-4 align-items-center">
          {/* Left Compact Intro + Controls */}
          <div className="col-lg-5">
            <Reveal>
              <div className="vv-kicker mb-2">Sports &amp; Co-Curricular</div>
              <h2 className="vv-sec-title mb-3">
                <span className="vv-light">Built for </span>
                <span className="vv-accent">Champions.</span>
              </h2>
              <p className="mb-3" style={{ fontSize: "0.94rem", lineHeight: 1.65 }}>
                From Basketball, Cricket, and Athletics to Karate, Silambam,
                Yoga, Music, and Bharatanatyam — every child discovers confidence
                beyond textbooks.
              </p>

              {/* Quick Pill Selectors */}
              <div className="d-flex flex-wrap gap-2 mb-4">
                {sportsSlides.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`vv-sport-pill ${
                      idx === activeIndex ? "active" : ""
                    }`}
                  >
                    {s.title.split(" ")[0]}
                  </button>
                ))}
              </div>

              {/* Carousel Prev/Next Buttons + Dots */}
              <div className="d-flex align-items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  className="vv-carousel-btn bg-white"
                  aria-label="Previous sport slide"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="vv-carousel-btn bg-white"
                  aria-label="Next sport slide"
                >
                  <ChevronRight size={18} />
                </button>
                <div className="d-flex align-items-center gap-1 ms-1">
                  {sportsSlides.map((s, idx) => (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`vv-dot ${idx === activeIndex ? "active" : ""}`}
                      aria-label={`Slide ${idx + 1}: ${s.title}`}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Single Auto-Sliding Frame */}
          <div className="col-lg-7">
            <Reveal delay={0.08}>
              <div className="vv-sports-frame">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.title}
                    src={current.image}
                    alt={current.alt}
                    initial={{ opacity: 0.25, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                  />
                </AnimatePresence>
                <div className="vv-sports-caption">
                  <span
                    className="badge rounded-pill text-uppercase fw-bold mb-2"
                    style={{
                      backgroundColor: "#d3701d",
                      fontSize: "0.64rem",
                      letterSpacing: "0.14em",
                      padding: "0.35rem 0.75rem",
                    }}
                  >
                    {current.category}
                  </span>
                  <h3 className="fw-black fs-4 mb-1">{current.title}</h3>
                  <p className="small mb-0" style={{ color: "rgba(255,255,255,0.88)" }}>
                    {current.subtitle}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
