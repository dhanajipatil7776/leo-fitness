import { ArrowRight, MessageCircle, MapPin, BadgeCheck } from "lucide-react";
import { GYM, IMAGES } from "../../lib/constants";

const TRUST = [
  "Affordable Membership",
  "Modern Equipment",
  "Hygiene Maintained",
];

export const Hero = () => {
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-[92vh] md:min-h-[100vh] flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="gym in Electronic City Bangalore - group workout at Leo Fitness Centre"
          className="w-full h-full object-cover slow-zoom"
          style={{ filter: "brightness(1.05) saturate(1.08) contrast(1.03)" }}
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>

      {/* Side stripe */}
      <div className="hidden md:block absolute left-0 top-0 bottom-0 w-1 bg-[#F5B800]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16 w-full pt-28 pb-20 md:pt-32">
        <div className="max-w-3xl stagger">
          <span className="inline-flex items-center gap-2 font-heading text-[11px] md:text-xs tracking-[0.3em] text-[#F5B800] mb-6">
            <span className="divider-red !w-8 !h-[2px]" />
            ELECTRONIC CITY · BANGALORE
          </span>

          <h1
            data-testid="hero-h1"
            className="font-display text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9]"
          >
            BEST GYM IN<br />
            ELECTRONIC CITY<br />
            <span className="text-[#F5B800]">— LEO FITNESS CENTRE</span>
          </h1>

          <p className="mt-7 max-w-xl font-body text-base md:text-lg text-white/80 leading-relaxed">
            {GYM.tagline}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href={GYM.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-cta-whatsapp"
              className="cta-red"
            >
              <MessageCircle size={18} />
              Book Free Trial on WhatsApp
              <ArrowRight size={18} />
            </a>

            <a
              href={GYM.directions}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-cta-directions"
              className="cta-outline"
            >
              <MapPin size={18} /> Get Directions
            </a>
          </div>

          {/* Trust badges */}
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3" data-testid="hero-trust-badges">
            {TRUST.map((t, i) => (
              <li
                key={t}
                data-testid={`hero-trust-${i}`}
                className="inline-flex items-center gap-2 font-heading text-[11px] md:text-xs tracking-widest text-white/80"
              >
                <BadgeCheck size={16} className="text-[#F5B800]" />
                {t.toUpperCase()}
              </li>
            ))}
          </ul>

          {/* Stats strip */}
          <div className="mt-12 grid grid-cols-3 gap-6 md:gap-10 max-w-xl">
            {[
              { v: "500+", l: "Active Members" },
              { v: "8+", l: "Training Programs" },
              { v: "16+", l: "Hours Open Daily" },
            ].map((s, i) => (
              <div key={i} data-testid={`hero-stat-${i}`}>
                <div className="font-display text-3xl md:text-5xl text-white">
                  {s.v}
                </div>
                <div className="mt-1 font-heading text-[11px] md:text-xs tracking-widest text-white/55">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom address bar */}
      <div className="hidden md:flex absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl w-full mx-auto px-6 md:px-10 lg:px-16 py-4 flex items-center justify-between text-xs font-heading tracking-widest text-white/70">
          <div className="inline-flex items-center gap-2">
            <MapPin size={14} className="text-[#F5B800]" />
            ELECTRONIC CITY PHASE 1, BANGALORE
          </div>
          <div>OPEN · 5:30 AM – 10:00 PM</div>
        </div>
      </div>
    </section>
  );
};
