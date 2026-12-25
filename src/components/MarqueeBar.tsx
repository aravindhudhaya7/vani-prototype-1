import { Sparkles } from "lucide-react";
import { marqueeAnnouncements } from "@/data/schoolData";

export default function MarqueeBar() {
  const repeated = [...marqueeAnnouncements, ...marqueeAnnouncements];

  return (
    <div
      className="vv-marquee d-flex align-items-stretch"
      role="region"
      aria-label="Latest school announcements"
    >
      <div className="vv-marquee-badge">
        <Sparkles size={13} aria-hidden="true" />
        <span>Latest</span>
      </div>
      <div className="vv-marquee-viewport">
        <div className="vv-marquee-track">
          {repeated.map((text, idx) => (
            <span className="vv-marquee-item" key={`${idx}-${text.slice(0, 12)}`}>
              <span>{text}</span>
              <span className="vv-marquee-dot" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
