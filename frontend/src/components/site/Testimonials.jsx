import { Quote, Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Rahul S.",
    role: "Member · 1 year",
    quote:
      "Clean and well-maintained gym with great equipment. Trainers are friendly and genuinely help you with form and diet. Best gym in Electronic City for the price.",
  },
  {
    name: "Sneha P.",
    role: "Member · 8 months",
    quote:
      "Very welcoming environment. The personal training really worked for me — lost 7 kg in 3 months. Highly recommend Leo Fitness Centre.",
  },
  {
    name: "Vikram K.",
    role: "Member · 2 years",
    quote:
      "Best gym in the area. Spacious, hygienic, and the trainers actually care. Great cardio section and free-weights area.",
  },
];

export const Testimonials = () => {
  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="relative bg-[#0A0A0A] py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="mb-12 max-w-2xl">
          <span className="inline-flex items-center gap-3 font-heading text-xs tracking-[0.3em] text-[#F5B800] mb-4">
            <span className="divider-red !w-8 !h-[2px]" /> MEMBER STORIES
          </span>
          <h2
            data-testid="testimonials-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[0.95]"
          >
            What Members<br />Say About <span className="text-[#F5B800]">Us</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {REVIEWS.map((r, i) => (
            <article
              key={i}
              data-testid={`testimonial-${i}`}
              className="relative bg-[#121212] border border-white/10 p-7 md:p-8 hover:border-[#F5B800] transition-colors"
            >
              <Quote className="text-[#F5B800]" size={28} />
              <div className="mt-4 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={14}
                    className="fill-[#F77F00] text-[#F77F00]"
                  />
                ))}
              </div>
              <p className="mt-5 font-body text-white/80 leading-relaxed text-[15px]">
                “{r.quote}”
              </p>
              <div className="mt-7 pt-5 border-t border-white/10">
                <div className="font-heading text-white tracking-wide">
                  {r.name}
                </div>
                <div className="font-body text-xs text-white/50 mt-1">
                  {r.role}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
