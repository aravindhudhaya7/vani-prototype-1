"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { foundationStats, schoolInfo } from "@/data/schoolData";

function CounterNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div ref={ref} className="vv-stat-num">
      {display}
      <span>{suffix}</span>
    </div>
  );
}

export default function FoundationsStats() {
  return (
    <section id="foundations" className="bg-white vv-section">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <Reveal>
              <div className="vv-kicker mb-2">Our Legacy</div>
              <h2 className="vv-sec-title mb-3">
                <span className="vv-light">Strong Foundations </span>
                <span className="vv-accent">Since 2002.</span>
              </h2>
              <p className="mb-3" style={{ fontSize: "0.95rem", lineHeight: 1.65 }}>
                <strong>{schoolInfo.name}</strong> is a CBSE Senior Secondary
                &amp; Junior College in West K.K. Nagar, Chennai, part of the{" "}
                <strong>Meenakshi Group of Institutions</strong> — nurturing
                confident learners through academics, values, arts, and sports.
              </p>
              <a href="#explore" className="vv-btn-outline-primary">
                <span>Explore Academics</span>
                <ArrowRight size={15} />
              </a>
            </Reveal>
          </div>

          <div className="col-lg-6">
            <div className="row g-3">
              {foundationStats.map((stat, idx) => (
                <div className="col-6" key={stat.label}>
                  <Reveal delay={idx * 0.06}>
                    <div className="vv-stat-pill-item">
                      <CounterNumber value={stat.value} suffix={stat.suffix} />
                      <div
                        className="text-uppercase fw-bold mt-1"
                        style={{
                          fontSize: "0.7rem",
                          letterSpacing: "0.1em",
                          color: "#4a403a",
                        }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
