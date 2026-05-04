import { Wallet, HeartHandshake, Trophy, Sparkles } from "lucide-react";
import { GYM } from "../../lib/constants";

const REASONS = [
  {
    icon: Wallet,
    title: "Affordable Plans",
    desc: "Honest pricing with no hidden fees. Flexible monthly and quarterly options.",
  },
  {
    icon: HeartHandshake,
    title: "Friendly Environment",
    desc: "A welcoming community where members and trainers actually know your name.",
  },
  {
    icon: Sparkles,
    title: "Beginner to Advanced",
    desc: "Programs that scale with your level — from your first squat to your first competition.",
  },
  {
    icon: Trophy,
    title: "Results Focused",
    desc: "Consistent progress tracking so you actually see the change, not just train.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section
      id="why"
      data-testid="why-section"
      className="relative bg-[#0F0F0F] py-24 md:py-32 border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-3 font-heading text-xs tracking-[0.3em] text-[#F5B800] mb-4">
            <span className="divider-red !w-8 !h-[2px]" /> WHY CHOOSE US
          </span>
          <h2
            data-testid="why-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[0.95]"
          >
            Reasons Members<br /><span className="text-[#F5B800]">Stay With Us</span>.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {REASONS.map((r, i) => (
            <article
              key={r.title}
              data-testid={`why-card-${i}`}
              className="relative bg-[#141414] border border-white/10 p-7 md:p-8 hover:border-[#F5B800] hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <div className="w-14 h-14 mx-auto grid place-items-center bg-[#F5B800]/10 border border-[#F5B800]/30 text-[#F5B800]">
                <r.icon size={26} />
              </div>
              <h3 className="font-heading text-lg md:text-xl text-white mt-6 leading-tight">
                {r.title}
              </h3>
              <p className="mt-3 font-body text-sm text-white/60 leading-relaxed">
                {r.desc}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href={GYM.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="why-cta-whatsapp"
            className="cta-red"
          >
            Book Free Trial on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};
