"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { newsItems } from "@/data/schoolData";

export default function WhatsNew() {
  const [startIdx, setStartIdx] = useState(0);

  // Continuous cycling auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setStartIdx((prev) => (prev + 1) % newsItems.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setStartIdx((i) => (i === 0 ? newsItems.length - 1 : i - 1));
  const next = () => setStartIdx((i) => (i + 1) % newsItems.length);

  // 3 visible cards, each occupying 4 grid columns (col-lg-4 = 4/12)
  const visibleItems = [0, 1, 2].map(
    (offset) => newsItems[(startIdx + offset) % newsItems.length]
  );

  return (
    <section id="news" className="bg-white vv-section">
      <div className="container">
        <Reveal>
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
            <div>
              <div className="vv-kicker mb-2">News &amp; Chronicles</div>
              <h2 className="vv-sec-title mb-0">
                <span className="vv-light">Latest </span>
                <span className="vv-accent">Campus Stories.</span>
              </h2>
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                onClick={prev}
                className="vv-carousel-btn"
                aria-label="Previous news slide"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                className="vv-carousel-btn"
                aria-label="Next news slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Each card occupies 4 grid columns (col-md-6 col-lg-4) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={startIdx}
            initial={{ opacity: 0.35, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0.35, x: -20 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="row g-4"
          >
            {visibleItems.map((item) => (
              <div className="col-md-6 col-lg-4" key={item.id}>
                <article className="vv-news-open-card">
                  <div className="vv-news-open-img" style={{ height: 220 }}>
                    <img src={item.image} alt={item.alt} />
                  </div>
                  <div
                    className="text-uppercase fw-bold mb-1"
                    style={{
                      fontSize: "0.66rem",
                      letterSpacing: "0.14em",
                      color: "#d3701d",
                    }}
                  >
                    {item.category} • {item.date}
                  </div>
                  <h3
                    className="fw-black mb-2"
                    style={{ fontSize: "1.12rem", lineHeight: 1.32, color: "#211d1b" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="small mb-2 flex-grow-1"
                    style={{ color: "#6c5f57", lineHeight: 1.58 }}
                  >
                    {item.excerpt}
                  </p>
                  <a
                    href="#admissions"
                    className="small fw-bold d-inline-flex align-items-center gap-1"
                    style={{ color: "#b35910" }}
                  >
                    <span>Read Story</span>
                    <ArrowRight size={13} />
                  </a>
                </article>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Indicator Dots */}
        <div className="d-flex justify-content-center gap-2 mt-4">
          {newsItems.map((n, idx) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setStartIdx(idx)}
              className={`vv-dot ${idx === startIdx ? "active" : ""}`}
              aria-label={`Show stories starting from ${n.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
