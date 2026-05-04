import { Check, Flame, MessageCircle } from "lucide-react";
import { GYM } from "../../lib/constants";

const PLANS = [
  {
    name: "Monthly",
    period: "/ month",
    badge: "Popular",
    features: [
      "Full gym access",
      "All group classes",
      "Locker access",
      "Diet guidance",
    ],
    highlight: false,
  },
  {
    name: "Quarterly",
    period: "/ 3 months",
    badge: "Best Value",
    features: [
      "Everything in Monthly",
      "1 free PT session",
      "Priority booking",
      "Save more vs monthly",
    ],
    highlight: true,
  },
];

export const Pricing = () => {
  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="relative bg-[#0A0A0A] py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-3 font-heading text-xs tracking-[0.3em] text-[#F5B800] mb-4">
            <span className="divider-red !w-8 !h-[2px]" /> MEMBERSHIP
          </span>
          <h2
            data-testid="pricing-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[0.95]"
          >
            Simple, <span className="text-[#F5B800]">Honest Pricing</span>.
          </h2>
          <p className="mt-5 font-body text-white/65">
            Pick a plan that fits you. Reach out on WhatsApp for current rates
            and ongoing offers.
          </p>

          {/* Offer banners */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <span
              data-testid="pricing-offer-trial"
              className="inline-flex items-center gap-2 bg-[#F5B800]/10 border border-[#F5B800]/40 text-[#F5B800] font-heading text-[11px] tracking-widest px-4 py-2"
            >
              <Flame size={14} /> FREE TRIAL AVAILABLE
            </span>
            <span
              data-testid="pricing-offer-limited"
              className="inline-flex items-center gap-2 bg-white/5 border border-white/15 text-white font-heading text-[11px] tracking-widest px-4 py-2"
            >
              <Flame size={14} className="text-[#F5B800]" /> LIMITED TIME OFFER
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6 max-w-4xl mx-auto">
          {PLANS.map((p, i) => (
            <article
              key={p.name}
              data-testid={`pricing-plan-${i}`}
              className={`relative p-8 md:p-10 transition-all duration-300 ${
                p.highlight
                  ? "bg-[#F5B800] text-[#0B0B0D] border border-[#F5B800]"
                  : "bg-[#121212] text-white border border-white/10 hover:border-[#F5B800]"
              }`}
            >
              <span
                className={`inline-block font-heading text-[11px] tracking-widest px-3 py-1 ${
                  p.highlight
                    ? "bg-[#0B0B0D] text-[#F5B800]"
                    : "bg-[#F5B800]/10 text-[#F5B800] border border-[#F5B800]/30"
                }`}
              >
                {p.badge.toUpperCase()}
              </span>

              <h3
                className={`font-display text-5xl md:text-6xl mt-6 leading-none ${
                  p.highlight ? "text-[#0B0B0D]" : "text-white"
                }`}
              >
                {p.name}
              </h3>
              <div
                className={`mt-2 font-heading text-sm tracking-widest ${
                  p.highlight ? "text-[#0B0B0D]/70" : "text-white/55"
                }`}
              >
                {p.period.toUpperCase()}
              </div>

              <ul className="mt-7 space-y-3">
                {p.features.map((f, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-3 font-body text-sm md:text-[15px] ${
                      p.highlight ? "text-[#0B0B0D]/85" : "text-white/80"
                    }`}
                  >
                    <Check
                      size={16}
                      className={`mt-1 shrink-0 ${
                        p.highlight ? "text-[#0B0B0D]" : "text-[#F5B800]"
                      }`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={GYM.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`pricing-cta-${i}`}
                className={`mt-9 inline-flex items-center gap-2 px-7 py-4 font-heading tracking-widest text-sm transition-transform hover:-translate-y-0.5 ${
                  p.highlight
                    ? "bg-[#0B0B0D] text-[#F5B800] hover:bg-black"
                    : "bg-[#F5B800] text-[#0B0B0D] hover:bg-[#FFCC1F]"
                }`}
              >
                <MessageCircle size={16} /> ENQUIRE ON WHATSAPP
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
