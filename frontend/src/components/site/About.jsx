import { CheckCircle2 } from "lucide-react";
import { IMAGES } from "../../lib/constants";

const POINTS = [
  "Modern strength & cardio equipment",
  "Certified personal trainers",
  "Air-conditioned, hygienic facility",
  "Customised diet & weight-loss plans",
];

export const About = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative bg-[#0A0A0A] py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="order-2 lg:order-1">
          <span className="inline-flex items-center gap-3 font-heading text-xs tracking-[0.3em] text-[#F5B800] mb-5">
            <span className="divider-red !w-8 !h-[2px]" /> ABOUT US
          </span>
          <h2
            data-testid="about-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[0.95]"
          >
            Where Discipline<br />Meets <span className="text-[#F5B800]">Strength</span>.
          </h2>
          <p className="mt-6 font-body text-white/70 leading-relaxed text-base md:text-lg">
            Leo Fitness Centre is a premium gym in Electronic City Bangalore,
            built for members who want real results — not just memberships. Our
            spacious facility in Electronic City Phase 1 brings together modern
            machines, certified coaches and a community that pushes you to show
            up every single day. Whether your goal is fat loss, muscle building,
            or simply staying fit, we have a program built for you.
          </p>

          <ul className="mt-8 grid sm:grid-cols-2 gap-3">
            {POINTS.map((p, i) => (
              <li
                key={i}
                data-testid={`about-point-${i}`}
                className="flex items-start gap-3 font-body text-white/85"
              >
                <CheckCircle2 size={18} className="text-[#F5B800] mt-1 shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 lg:order-2 relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={IMAGES.reception}
              alt="Leo Fitness Centre reception desk - personal training gym Bangalore"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          {/* Offset frame */}
          <div className="hidden md:block absolute -bottom-6 -left-6 w-2/3 h-24 border-l-4 border-b-4 border-[#F5B800] pointer-events-none" />
          {/* Tag */}
          <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-sm px-4 py-3 border-l-2 border-[#F5B800]">
            <div className="font-display text-3xl text-white leading-none">10+</div>
            <div className="font-heading text-[11px] tracking-widest text-white/60 mt-1">
              YEARS OF TRUST
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
