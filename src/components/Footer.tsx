import {
  ArrowRight,
  Facebook,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { footerColumns, schoolInfo } from "@/data/schoolData";

export default function Footer() {
  return (
    <footer id="footer" className="vv-footer pt-5 pb-4">
      <div className="container">
        <div className="row g-4 pb-4">
          {/* Logo vani-new-logo.webp + Clickable Contacts */}
          <div className="col-lg-4">
            <a href="#hero" className="vv-footer-logo-wrap">
              <img
                src={schoolInfo.logo}
                alt="Vani Vidyalaya Senior Secondary & Junior College"
              />
            </a>

            <p
              className="small mb-3"
              style={{ lineHeight: 1.6, color: "rgba(255,255,255,0.74)" }}
            >
              {schoolInfo.group}. {schoolInfo.affiliation}.
            </p>

            <div className="d-flex align-items-start gap-2 small mb-2">
              <MapPin size={14} color="#d3701d" className="mt-1 flex-shrink-0" />
              <a
                href={schoolInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white-50"
              >
                {schoolInfo.address}
              </a>
            </div>
            <div className="d-flex align-items-center gap-2 small mb-2">
              <Phone size={14} color="#d3701d" className="flex-shrink-0" />
              <a href={schoolInfo.phoneHref} className="text-white">
                {schoolInfo.phone}
              </a>
            </div>
            <div className="d-flex align-items-center gap-2 small">
              <Mail size={14} color="#d3701d" className="flex-shrink-0" />
              <a href={schoolInfo.emailHref} className="text-white-50">
                {schoolInfo.email}
              </a>
            </div>
          </div>

          {footerColumns.map((col) => (
            <div className="col-6 col-md-4 col-lg-2" key={col.heading}>
              <h3 className="vv-footer-heading">{col.heading}</h3>
              <ul className="list-unstyled mb-0">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="vv-footer-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-md-4 col-lg-2">
            <h3 className="vv-footer-heading">Connect</h3>
            <div className="d-flex flex-wrap gap-2 mb-3">
              <a href="#footer" aria-label="Facebook" className="vv-social-ring">
                <Facebook size={15} />
              </a>
              <a href="#footer" aria-label="Instagram" className="vv-social-ring">
                <Instagram size={15} />
              </a>
              <a href="#footer" aria-label="YouTube" className="vv-social-ring">
                <Youtube size={15} />
              </a>
              <a
                href={`https://${schoolInfo.website}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
                className="vv-social-ring"
              >
                <Globe size={15} />
              </a>
            </div>
            <a href="#admissions" className="vv-btn-primary w-100">
              <span>Enquire</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>

        <div className="vv-footer-bar pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small">
          <div style={{ color: "rgba(255,255,255,0.65)" }}>
            © 2026 {schoolInfo.name}, Chennai. All rights reserved.
          </div>
          <div style={{ color: "#f9b682" }}>
            CBSE Affiliation No. {schoolInfo.affiliationCode} • {schoolInfo.established}
          </div>
        </div>
      </div>
    </footer>
  );
}
