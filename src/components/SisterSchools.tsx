import { ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";
import { sisterSchools } from "@/data/schoolData";

export default function SisterSchools() {
  return (
    <section id="sister-schools" className="vv-cream-band vv-section">
      <div className="container">
        <Reveal>
          <div className="text-center mx-auto mb-4" style={{ maxWidth: 650 }}>
            <div className="vv-kicker vv-kicker-center justify-content-center mb-2">
              Meenakshi Group of Schools
            </div>
            <h2 className="vv-sec-title mb-2">
              <span className="vv-light">Our Sister </span>
              <span className="vv-accent">Institutions.</span>
            </h2>
            <p className="small mb-0 text-secondary">
              Click any institution logo to visit its website in a new tab.
            </p>
          </div>
        </Reveal>

        {/* Open circular medallion layout — NO MGI logo, NO boxes */}
        <div className="row g-4 row-cols-2 row-cols-md-3 row-cols-lg-5 justify-content-center">
          {sisterSchools.map((school, idx) => (
            <div className="col" key={school.name}>
              <Reveal delay={idx * 0.06}>
                <a
                  href={school.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vv-group-orbit-link"
                  title={`Visit ${school.name}`}
                >
                  <div className="vv-group-medallion">
                    <img src={school.logo} alt={school.name} />
                  </div>
                  <div
                    className="fw-bold mb-1"
                    style={{ fontSize: "0.82rem", lineHeight: 1.3 }}
                  >
                    {school.name}
                  </div>
                  <div
                    className="d-inline-flex align-items-center gap-1 fw-bold"
                    style={{ fontSize: "0.7rem", color: "#d3701d" }}
                  >
                    <span>{school.location}</span>
                    <ExternalLink size={11} />
                  </div>
                </a>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
