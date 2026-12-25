"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { exploreItems } from "@/data/schoolData";

export default function ExploreGrid() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="explore" className="vv-cream-band vv-section">
      <div className="container">
        <div className="row g-4 align-items-center">
          {/* Left Editorial Intro (Matches Screenshot 1) */}
          <div className="col-lg-4">
            <Reveal>
              <div className="vv-kicker mb-2">Academics &amp; Facilities</div>
              <h2 className="vv-sec-title mb-3">
                <span className="vv-light">Welcome to </span>
                <span className="d-block">
                  Vani <span className="vv-accent">Campus.</span>
                </span>
              </h2>
              <p className="mb-3" style={{ fontSize: "0.94rem", lineHeight: 1.65 }}>
                We blend CBSE academic excellence with practical science labs,
                performing arts, robotics, and joyful early-years discovery.
                Select any strip to explore.
              </p>
              <div className="small fw-bold" style={{ color: "#b35910" }}>
                Now Viewing: {exploreItems[activeIdx].title}
              </div>
            </Reveal>
          </div>

          {/* Right Expanding Vertical Rounded Photo Strips (Matches Screenshot 1!) */}
          <div className="col-lg-8">
            <Reveal delay={0.08}>
              <div className="vv-accordion-strips">
                {exploreItems.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <div
                      key={item.number}
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveIdx(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveIdx(idx);
                        }
                      }}
                      className={`vv-strip-panel ${isActive ? "active" : ""}`}
                      aria-label={`Explore ${item.title}`}
                      aria-expanded={isActive}
                    >
                      <img src={item.image} alt={item.alt} />
                      <div className="vv-strip-overlay" />

                      {/* Vertical Label for Inactive Strips */}
                      <span className="vv-strip-vertical-label">
                        {item.shortLabel}
                      </span>

                      {/* Expanded Content for Active Strip */}
                      <div className="vv-strip-active-content">
                        <div
                          className="text-uppercase fw-bold mb-1"
                          style={{
                            fontSize: "0.66rem",
                            letterSpacing: "0.14em",
                            color: "#ffc18e",
                          }}
                        >
                          {item.number} • Facility
                        </div>
                        <h3 className="fw-black fs-4 mb-2">{item.title}</h3>
                        <ul className="list-unstyled small mb-3">
                          {item.highlights.map((h) => (
                            <li
                              key={h}
                              className="d-flex align-items-center gap-1 mb-1"
                            >
                              <Check size={14} color="#ffc18e" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                        <a href="#admissions" className="vv-btn-white-pill">
                          <span>Learn More</span>
                          <ArrowRight size={14} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
