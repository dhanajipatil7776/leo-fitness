import { Instagram, Facebook, MapPin, Phone, Clock } from "lucide-react";
import { GYM, NAV_LINKS } from "../../lib/constants";

export const Footer = () => {
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-black border-t border-white/10 pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 grid place-items-center bg-[#F5B800] text-[#0B0B0D] font-display text-3xl">
              L
            </span>
            <span className="font-heading text-white text-lg tracking-wider">
              LEO <span className="text-[#F5B800]">FITNESS</span> CENTRE
            </span>
          </div>
          <p className="mt-5 font-body text-white/55 max-w-md leading-relaxed">
            The best gym in Electronic City Bangalore. Strength training, cardio,
            personal training and weight loss programs — all under one roof.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              data-testid="footer-instagram"
              className="w-10 h-10 grid place-items-center border border-white/15 text-white/70 hover:text-white hover:border-[#F5B800] hover:bg-[#F5B800]/10 transition-colors"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              data-testid="footer-facebook"
              className="w-10 h-10 grid place-items-center border border-white/15 text-white/70 hover:text-white hover:border-[#F5B800] hover:bg-[#F5B800]/10 transition-colors"
            >
              <Facebook size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-sm tracking-widest text-white mb-5">
            EXPLORE
          </h4>
          <ul className="space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() =>
                    document
                      .getElementById(l.id)
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  data-testid={`footer-link-${l.id}`}
                  className="font-body text-sm text-white/60 hover:text-[#F5B800] transition-colors"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm tracking-widest text-white mb-5">
            CONTACT
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm text-white/60">
              <MapPin size={14} className="text-[#F5B800] mt-1 shrink-0" />
              {GYM.address}
            </li>
            <li>
              <a
                href={`tel:${GYM.phoneRaw}`}
                className="flex items-start gap-3 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Phone size={14} className="text-[#F5B800] mt-1 shrink-0" />
                {GYM.phone}
              </a>
            </li>
            <li className="flex items-start gap-3 text-sm text-white/60">
              <Clock size={14} className="text-[#F5B800] mt-1 shrink-0" />
              <div>
                <div>{GYM.timings.morning}</div>
                <div>{GYM.timings.evening}</div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14 border-t border-white/10 pt-6 max-w-7xl mx-auto px-6 md:px-10 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="font-body text-xs text-white/40">
          © {new Date().getFullYear()} Leo Fitness Centre · All rights reserved.
        </p>
        <p className="font-heading text-[11px] tracking-widest text-white/40">
          GYM IN ELECTRONIC CITY · BANGALORE
        </p>
      </div>
    </footer>
  );
};
