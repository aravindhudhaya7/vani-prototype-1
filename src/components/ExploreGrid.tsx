"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Sparkles,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { academicStages, pathwayHighlights } from "@/data/schoolData";

function renderPillarIcon(icon: "spark" | "compass" | "book" | "award") {
  const props = { size: 17 };
  switch (icon) {
    case "spark":
      return <Sparkles {...props} />;
    case "compass":
      return <Compass {...props} />;
    case "book":
      return <BookOpen {...props} />;
    case "award":
      return <Award {...props} />;
  }
}

export default function ExploreGrid() {
  const [activeId, setActiveId] = useState(academicStages[0].id);
  const stage =
    academicStages.find((s) => s.id === activeId) || academicStages[0];

  return (
    <section id="explore" className="bg-white vv-section">
      <div className="container">
        <Reveal>
          <div className="text-center mx-auto mb-4" style={{ maxWidth: 680 }}>
            <div className="vv-kicker vv-kicker-center justify-content-center mb-2">
              Academic Pathways • CBSE
            </div>
            <h2 className="vv-sec-title mb-2">
              <span className="vv-light">From First Steps to </span>
              <span className="vv-accent">Global Readiness.</span>
            </h2>
            <p className="small mb-0 text-secondary">
              An NEP-aligned learning journey guiding every student from joyful
              early discovery to senior-secondary board distinction.
            </p>
          </div>
        </Reveal>

        {/* Animated Stage Tabs */}
        <Reveal delay={0.06}>
          <div className="text-center mb-4">
            <div className="vv-stage-tabs-wrap">
              {academicStages.map((s) => {
                const isActive = s.id === activeId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveId(s.id)}
                    className={`vv-stage-tab ${isActive ? "active" : ""}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="vvStagePill"
                        className="vv-stage-tab-pill"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 30,
                        }}
                      />
                    )}
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Active Stage Split Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: [0.19, 1, 0.22, 1] }}
            className="row g-4 align-items-center mb-4"
          >
            <div className="col-lg-6">
              <div className="vv-pathway-photo-wrap">
                <img src={stage.image} alt={stage.alt} />
                <span className="vv-pathway-grade-chip">{stage.grades}</span>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="ps-lg-2">
                <div
                  className="text-uppercase fw-bold mb-1"
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.14em",
                    color: "#d3701d",
                  }}
                >
                  {stage.label} Stage • {stage.grades}
                </div>
                <h3
                  className="fw-black mb-2"
                  style={{
                    fontSize: "clamp(1.35rem, 2.2vw, 1.85rem)",
                    color: "#211d1b",
                    lineHeight: 1.2,
                  }}
                >
                  {stage.title}
                </h3>
                <p
                  className="mb-3"
                  style={{ fontSize: "0.94rem", lineHeight: 1.62, color: "#5a4e47" }}
                >
                  {stage.summary}
                </p>

                <div className="mb-3">
                  {stage.pillars.map((p) => (
                    <div className="vv-pathway-pillar" key={p.title}>
                      <span className="vv-pathway-icon">
                        {renderPillarIcon(p.icon)}
                      </span>
                      <div>
                        <div className="fw-bold small" style={{ color: "#211d1b" }}>
                          {p.title}
                        </div>
                        <div className="small text-secondary">{p.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="d-flex flex-wrap gap-2 mb-3">
                  {stage.subjects.map((sub) => (
                    <span className="vv-subject-chip" key={sub}>
                      {sub}
                    </span>
                  ))}
                </div>

                <a href="#admissions" className="vv-btn-primary">
                  <span>Enquire for {stage.label}</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Subtle Micro Highlight Pills */}
        <div className="d-flex flex-wrap justify-content-center gap-2 pt-2">
          {pathwayHighlights.map((item) => (
            <span className="vv-micro-highlight" key={item}>
              <CheckCircle2 size={14} color="#d3701d" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
