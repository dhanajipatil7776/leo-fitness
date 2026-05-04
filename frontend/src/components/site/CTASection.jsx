import { ArrowRight, MessageCircle } from "lucide-react";
import { GYM } from "../../lib/constants";

export const CTASection = () => {
  return (
    <section
      data-testid="final-cta-section"
      className="relative overflow-hidden bg-[#0A0A0A] border-y border-white/10"
    >
      {/* Decorative diagonal accent */}
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full bg-[#F5B800]/8 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-[360px] h-[360px] rounded-full bg-[#F5B800]/6 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-24 md:py-28 text-center">
        <span className="inline-flex items-center gap-3 font-heading text-xs tracking-[0.3em] text-[#F5B800] mb-5">
          <span className="divider-red !w-8 !h-[2px]" /> READY TO START
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-7xl text-white leading-[0.95] max-w-4xl mx-auto">
          Book Your <span className="text-[#F5B800]">Free Trial</span> Today
        </h2>
        <p className="mt-5 max-w-2xl mx-auto font-body text-white/70 text-base md:text-lg">
          Walk in, train with us, see the difference. No commitment. No hidden
          fees. Just one focused session at the best gym in Electronic City.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={GYM.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="final-cta-whatsapp"
            className="cta-red"
          >
            <MessageCircle size={18} /> Book Free Trial on WhatsApp{" "}
            <ArrowRight size={18} />
          </a>
          <a
            href={`tel:${GYM.phoneRaw}`}
            data-testid="final-cta-call"
            className="cta-outline"
          >
            Call {GYM.phone}
          </a>
        </div>
      </div>
    </section>
  );
};
