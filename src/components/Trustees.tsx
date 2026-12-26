import Reveal from "@/components/Reveal";
import { boardTrustees, chairmanProfile } from "@/data/schoolData";

export default function Trustees() {
  return (
    <section id="trustees" className="vv-cream-band vv-section">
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

        {/* Row 1: Elite Editorial Portraits (Founder, Founder Chairman, Managing Trustee) */}
        <div className="row g-4 justify-content-center mb-5">
          {boardTrustees.map((person, idx) => (
            <div className="col-sm-6 col-md-4" key={person.name}>
              <Reveal delay={idx * 0.08} className="h-100">
                <article className="vv-trustee-editorial">
                  <div className="vv-trustee-portrait">
                    <img src={person.image} alt={person.name} />
                    <span className="vv-trustee-role-pill">{person.role}</span>
                  </div>
                  <div className="vv-trustee-accent-line" />
                  <h3
                    className="fw-black fs-5 mb-1"
                    style={{ color: "#211d1b", lineHeight: 1.2 }}
                  >
                    {person.name}
                  </h3>
                  <p
                    className="small mb-0"
                    style={{ color: "#6c5f57", lineHeight: 1.55 }}
                  >
                    {person.bio}
                  </p>
                </article>
              </Reveal>
            </div>
          ))}
        </div>

        {/* Row 2: Elevated Chairman Feature Band (5-grid photo + 7-grid message) */}
        <Reveal delay={0.12}>
          <div className="vv-chairman-feature">
            <div className="row g-4 align-items-center">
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
                    style={{ fontSize: "0.97rem", lineHeight: 1.7, color: "#4a403a" }}
                  >
                    “{chairmanProfile.message}”
                  </p>
                  <p
                    className="fst-italic fw-bold mb-0"
                    style={{ fontSize: "0.93rem", color: "#b35910" }}
                  >
                    {chairmanProfile.highlight}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
