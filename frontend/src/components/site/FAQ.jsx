import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "Do you provide personal training?",
    a: "Yes. We have certified personal trainers offering 1-on-1 sessions with custom workout plans, form correction and weekly progress tracking. Reach out on WhatsApp for available slots and pricing.",
  },
  {
    q: "Do you have group classes?",
    a: "Absolutely — we run regular group classes including Yoga, Zumba, CrossFit, and TRX. Group energy is a huge motivator and a great way to meet members.",
  },
  {
    q: "Is a free trial available?",
    a: "Yes. New members can book a free trial session. Just message us on WhatsApp and we'll set it up at a time that suits you.",
  },
  {
    q: "What are the gym timings?",
    a: "Morning 5:30 AM – 1:00 PM and Evening 3:30 PM – 10:00 PM. We are open all 7 days.",
  },
];

export const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="relative bg-[#0F0F0F] py-24 md:py-32 border-y border-white/5"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-3 font-heading text-xs tracking-[0.3em] text-[#F5B800] mb-4">
            <span className="divider-red !w-8 !h-[2px]" /> COMMON QUESTIONS
          </span>
          <h2
            data-testid="faq-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[0.95]"
          >
            Frequently <span className="text-[#F5B800]">Asked</span>.
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                data-testid={`faq-item-${i}`}
                className="py-2"
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  data-testid={`faq-toggle-${i}`}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-base md:text-lg text-white tracking-wide group-hover:text-[#F5B800] transition-colors">
                    {f.q}
                  </span>
                  <span
                    className={`shrink-0 w-9 h-9 grid place-items-center border transition-all ${
                      isOpen
                        ? "border-[#F5B800] bg-[#F5B800] text-[#0B0B0D]"
                        : "border-white/15 text-white/60"
                    }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pb-6"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-body text-sm md:text-base text-white/70 leading-relaxed pr-12">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
