"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import { testimonials } from "@/data/schoolData";

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const current = testimonials[activeIdx];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % testimonials.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setActiveIdx((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setActiveIdx((i) => (i + 1) % testimonials.length);

  return (
    <section id="testimonials" className="vv-cream-band vv-section">
      <div className="container">
        <Reveal>
          <div className="text-center mx-auto mb-4" style={{ maxWidth: 620 }}>
            <div className="vv-kicker vv-kicker-center justify-content-center mb-2">
              Parent &amp; Alumni Voices
            </div>
            <h2 className="vv-sec-title mb-0">
              <span className="vv-light">What Our </span>
              <span className="vv-accent">Families Say.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="vv-testimonial-ribbon mx-auto" style={{ maxWidth: 940 }}>
            <div className="d-flex align-items-center justify-content-end gap-2 mb-3">
              <button
                type="button"
                onClick={prev}
                className="vv-carousel-btn bg-white"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={next}
                className="vv-carousel-btn bg-white"
                aria-label="Next testimonial"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.parentName}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="row g-3 align-items-center"
              >
                <div className="col-auto">
                  <img
                    src={current.image}
                    alt={current.parentName}
                    className="vv-avatar-sm"
                  />
                </div>
                <div className="col">
                  <div className="d-flex gap-1 mb-2">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} size={14} fill="#d3701d" color="#d3701d" />
                    ))}
                  </div>
                  <p
                    className="fst-italic mb-2"
                    style={{
                      fontSize: "1.05rem",
                      lineHeight: 1.5,
                      color: "#211d1b",
                    }}
                  >
                    “{current.quote}”
                  </p>
                  <div className="small">
                    <strong style={{ color: "#211d1b" }}>
                      {current.parentName}
                    </strong>{" "}
                    <span style={{ color: "#b35910" }}>
                      — {current.studentGrade}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="d-flex justify-content-center gap-2 mt-3">
              {testimonials.map((t, idx) => (
                <button
                  key={t.parentName}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`vv-dot ${idx === activeIdx ? "active" : ""}`}
                  aria-label={`Testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
