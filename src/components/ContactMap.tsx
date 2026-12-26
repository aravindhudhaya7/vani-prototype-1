import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { schoolInfo } from "@/data/schoolData";

export default function ContactMap() {
  return (
    <section id="contact" className="bg-white vv-section">
      <div className="container">
        <Reveal>
          <div className="mb-4">
            <div className="vv-kicker mb-2">Reach Us</div>
            <h2 className="vv-sec-title mb-0">
              <span className="vv-light">Visit Our </span>
              <span className="vv-accent">Chennai Campus.</span>
            </h2>
          </div>
        </Reveal>

        <div className="row g-4 align-items-stretch">
          {/* Left: Campus Image ABOVE Clickable Address, Phone, Email & Hours */}
          <div className="col-lg-5">
            <Reveal className="h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="vv-reach-img">
                  <img
                    src={schoolInfo.reachCampusImage}
                    alt="Vani Vidyalaya Chennai Campus"
                  />
                </div>

                <div>
                  <a
                    href={schoolInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vv-reach-link"
                  >
                    <span className="vv-reach-dot">
                      <MapPin size={17} />
                    </span>
                    <span>
                      <span
                        className="d-block fw-bold"
                        style={{ fontSize: "0.9rem" }}
                      >
                        {schoolInfo.address}
                      </span>
                      <span
                        className="small d-inline-flex align-items-center gap-1"
                        style={{ color: "#d3701d" }}
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink size={11} />
                      </span>
                    </span>
                  </a>

                  <a href={schoolInfo.phoneHref} className="vv-reach-link">
                    <span className="vv-reach-dot">
                      <Phone size={17} />
                    </span>
                    <span className="d-flex flex-column justify-content-center">
                      <span className="fw-black">{schoolInfo.phone}</span>
                      <span className="small text-secondary">Click to call</span>
                    </span>
                  </a>

                  <a href={schoolInfo.emailHref} className="vv-reach-link">
                    <span className="vv-reach-dot">
                      <Mail size={17} />
                    </span>
                    <span className="d-flex flex-column justify-content-center">
                      <span className="fw-bold">{schoolInfo.email}</span>
                      <span className="small text-secondary">Click to email</span>
                    </span>
                  </a>

                  <div className="vv-reach-link" style={{ cursor: "default" }}>
                    <span className="vv-reach-dot">
                      <Clock size={17} />
                    </span>
                    <span className="d-flex flex-column justify-content-center">
                      <span
                        className="fw-bold"
                        style={{ fontSize: "0.9rem" }}
                      >
                        {schoolInfo.officeHours}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Full-Bleed Responsive Google Map (NO Reveal transform wrapper to avoid iframe clipping) */}
          <div className="col-lg-7">
            <div className="vv-map-card">
              <div className="vv-map-rounded">
                <iframe
                  title="Vani Vidyalaya West K.K. Nagar Chennai Map"
                  src={schoolInfo.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: 0,
                    display: "block",
                  }}
                  loading="eager"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="vv-map-footer">
                <div>
                  <div
                    className="fw-black"
                    style={{ fontSize: "0.92rem", color: "#211d1b" }}
                  >
                    {schoolInfo.name}, West K.K. Nagar
                  </div>
                  <div className="small text-secondary">
                    Chennai – 600 078 • Easy access via bus &amp; metro
                  </div>
                </div>
                <a
                  href={schoolInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vv-btn-primary flex-shrink-0"
                  style={{ padding: "0.52rem 1.15rem", fontSize: "0.72rem" }}
                >
                  <Navigation size={13} />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
