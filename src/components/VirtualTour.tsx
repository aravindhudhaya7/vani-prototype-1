"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Compass, Maximize2, X } from "lucide-react";
import Reveal from "@/components/Reveal";
import { schoolInfo, tourSpots } from "@/data/schoolData";

export default function VirtualTour() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const spot = tourSpots[activeIdx];

  // Continuous cycling auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % tourSpots.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    if (modalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  const prev = () =>
    setActiveIdx((i) => (i === 0 ? tourSpots.length - 1 : i - 1));
  const next = () => setActiveIdx((i) => (i + 1) % tourSpots.length);

  return (
    <>
      <section id="virtual-tour" className="vv-cream-band vv-section">
        <div className="container">
          <Reveal>
            <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
              <div>
                <div className="vv-kicker mb-2">Interactive Campus View</div>
                <h2 className="vv-sec-title mb-0">
                  <span className="vv-light">Explore Our </span>
                  <span className="vv-accent">Campus Spaces.</span>
                </h2>
              </div>

              <div className="d-flex align-items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  className="vv-carousel-btn bg-white"
                  aria-label="Previous campus space"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="vv-carousel-btn bg-white"
                  aria-label="Next campus space"
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="vv-btn-outline-primary ms-1"
                >
                  <Maximize2 size={14} />
                  <span>Fullscreen</span>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Left side horizontal bar buttons stacked one by one + Right horizontal 16:9 image frame */}
          <div className="row g-4 align-items-center">
            <div className="col-lg-4">
              <Reveal>
                <div className="d-flex flex-column gap-2">
                  {tourSpots.map((s, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`vv-tour-tab-btn ${isActive ? "active" : ""}`}
                      >
                        <span className="d-flex align-items-center gap-2">
                          <Compass
                            size={16}
                            style={{
                              color: isActive ? "#ffffff" : "#d3701d",
                              flexShrink: 0,
                            }}
                          />
                          <span>{s.label}</span>
                        </span>
                        <span
                          className="small fw-bold"
                          style={{ opacity: isActive ? 0.95 : 0.45 }}
                        >
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Progress dots */}
                <div className="d-flex align-items-center gap-2 mt-3 ps-1">
                  {tourSpots.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`vv-dot ${idx === activeIdx ? "active" : ""}`}
                      aria-label={`View ${s.label}`}
                    />
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="col-lg-8">
              <Reveal delay={0.08}>
                <div className="vv-tour-rect-frame">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={spot.id}
                      src={spot.image}
                      alt={spot.title}
                      initial={{ opacity: 0.2, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.2 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </AnimatePresence>

                  <div className="vv-tour-highlight-caption">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={spot.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="vv-tour-title-highlight">
                          {spot.title}
                        </div>
                        <p
                          className="small mb-0"
                          style={{
                            color: "rgba(255,255,255,0.92)",
                            maxWidth: 560,
                          }}
                        >
                          {spot.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {modalOpen && (
        <>
          <div
            className="modal-backdrop fade show"
            onClick={() => setModalOpen(false)}
          />
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <div className="modal-dialog modal-xl modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                <div
                  className="modal-header border-0 text-white py-3 px-4"
                  style={{ backgroundColor: "#d3701d" }}
                >
                  <div className="fw-black fs-6">
                    {schoolInfo.name} — {spot.title}
                  </div>
                  <button
                    type="button"
                    className="btn border-0 text-white p-1"
                    onClick={() => setModalOpen(false)}
                    aria-label="Close"
                  >
                    <X size={22} />
                  </button>
                </div>
                <div className="modal-body p-3">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    className="w-100 rounded-3"
                    style={{ maxHeight: "70vh", objectFit: "cover" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
