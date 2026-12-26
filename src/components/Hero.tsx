"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { heroSlides } from "@/data/schoolData";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  const slide = heroSlides[activeIndex];

  useEffect(() => {
    const delay = slide.type === "video" && !videoFailed ? 12000 : 6000;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [activeIndex, slide.type, videoFailed]);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? heroSlides.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i + 1) % heroSlides.length);

  return (
    <section
      id="hero"
      className="vv-hero-carousel"
      aria-label="Hero showcase slider"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0.35 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.35 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="position-absolute top-0 start-0 w-100 h-100"
        >
          {slide.type === "video" && !videoFailed && slide.videoSrc ? (
            <video
              key={slide.videoSrc}
              src={slide.videoSrc}
              poster={slide.image}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onError={() => setVideoFailed(true)}
              className="vv-hero-media video-center"
            />
          ) : (
            <img
              src={slide.image}
              alt={`${slide.titleLight} ${slide.titleStrong}`}
              className={`vv-hero-media vv-hero-kenburns ${slide.mediaPosition}`}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Clean neutral overlay */}
      <div className="vv-hero-overlay" aria-hidden="true" />

      <div className="vv-hero-inner">
        <div className="container">
          <div className="row">
            <div className="col-lg-9 col-xl-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="vv-hero-pill mb-3">
                    {slide.type === "video" ? (
                      <Play size={12} fill="currentColor" />
                    ) : (
                      <Award size={13} />
                    )}
                    <span>{slide.badge}</span>
                  </div>

                  <h1 className="vv-hero-h1 mb-3">
                    <span className="fw-light d-block">{slide.titleLight}</span>
                    <span>
                      {slide.titleStrong}{" "}
                      <span className="vv-accent">{slide.titleAccent}</span>
                    </span>
                  </h1>

                  <p className="vv-hero-sub mb-4">{slide.subtitle}</p>

                  <div className="d-flex flex-wrap gap-3">
                    <a href={slide.primaryCta.href} className="vv-btn-primary">
                      <span>{slide.primaryCta.label}</span>
                      <ArrowRight size={15} />
                    </a>
                    <a
                      href={slide.secondaryCta.href}
                      className="vv-btn-outline-light"
                    >
                      <span>{slide.secondaryCta.label}</span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Buttons */}
      <button
        type="button"
        onClick={prev}
        className="vv-hero-arrow prev"
        aria-label="Previous hero slide"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        onClick={next}
        className="vv-hero-arrow next"
        aria-label="Next hero slide"
      >
        <ChevronRight size={22} />
      </button>

      <div className="vv-hero-dots">
        {heroSlides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`vv-dot ${idx === activeIndex ? "active" : ""}`}
            aria-label={`Hero slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
