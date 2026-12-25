import Reveal from "@/components/Reveal";
import { boardTrustees, chairmanProfile } from "@/data/schoolData";

export default function Trustees() {
  return (
    <section id="trustees" className="bg-white vv-section">
      <div className="container">
        <Reveal>
          <div className="text-center mx-auto mb-4" style={{ maxWidth: 620 }}>
            <div className="vv-kicker vv-kicker-center justify-content-center mb-2">
              Leadership &amp; Governance
            </div>
            <h2 className="vv-sec-title mb-0">
              <span className="vv-light">Board of </span>
              <span className="vv-accent">Trustees</span>
            </h2>
          </div>
        </Reveal>

        {/* Row 1: 3 Trustees ONLY — Curved #d3701d Backdrop Style (Screenshot 2) */}
        <div className="row g-4 justify-content-center mb-5">
          {boardTrustees.map((person, idx) => (
            <div className="col-sm-6 col-md-4" key={person.name}>
              <Reveal delay={idx * 0.08}>
                <div className="vv-director-card">
                  <div className="vv-director-back" aria-hidden="true">
                    <span className="vv-director-ghost-word">
                      {person.ghostText}
                    </span>
                  </div>
                  <img
                    src={person.image}
                    alt={person.name}
                    className="vv-director-img"
                  />
                  <div className="vv-director-fade">
                    <div className="fw-black fs-6 lh-sm">{person.name}</div>
                    <div
                      className="small"
                      style={{ color: "rgba(255,255,255,0.92)", fontSize: "0.78rem" }}
                    >
                      {person.role}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>

        {/* Row 2: Chairman (Gokul) — Separate 5 Grid Photo + 7 Grid Short Message */}
        <Reveal delay={0.12}>
          <div className="row g-4 align-items-center pt-2">
            <div className="col-lg-5">
              <div className="vv-chairman-photo">
                <img
                  src={chairmanProfile.image}
                  alt={chairmanProfile.name}
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="ps-lg-3">
                <div className="vv-kicker mb-2">Chairman&apos;s Message</div>
                <h3 className="fw-black fs-2 mb-1" style={{ color: "#211d1b" }}>
                  {chairmanProfile.name}
                </h3>
                <div
                  className="fw-bold mb-3"
                  style={{ fontSize: "0.84rem", color: "#d3701d" }}
                >
                  {chairmanProfile.role}
                </div>
                <p
                  className="mb-3"
                  style={{ fontSize: "0.98rem", lineHeight: 1.72, color: "#4a403a" }}
                >
                  “{chairmanProfile.message}”
                </p>
                <p
                  className="fst-italic fw-bold mb-0"
                  style={{ fontSize: "0.94rem", color: "#b35910" }}
                >
                  {chairmanProfile.highlight}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
