import {
  LayoutGrid,
  Lock,
  Camera,
  SprayCan,
  Wrench,
} from "lucide-react";
import { IMAGES } from "../../lib/constants";

const ITEMS = [
  {
    icon: LayoutGrid,
    title: "Spacious Workout Area",
    desc: "Wide, well-ventilated gym floor for comfortable training.",
  },
  {
    icon: Lock,
    title: "Locker Facility",
    desc: "Personal lockers to keep your belongings safe.",
  },
  {
    icon: Camera,
    title: "CCTV Security",
    desc: "24/7 surveillance for member safety.",
  },
  {
    icon: SprayCan,
    title: "Hygienic Environment",
    desc: "Daily sanitised equipment and clean facilities.",
  },
  {
    icon: Wrench,
    title: "Modern Equipment",
    desc: "Latest cardio, strength and functional machines.",
  },
];

export const Facilities = () => {
  return (
    <section
      id="facilities"
      data-testid="facilities-section"
      className="relative bg-[#0A0A0A] py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-3 font-heading text-xs tracking-[0.3em] text-[#F5B800] mb-4">
            <span className="divider-red !w-8 !h-[2px]" /> FACILITIES
          </span>
          <h2
            data-testid="facilities-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[0.95]"
          >
            Built For<br />Your <span className="text-[#F5B800]">Comfort</span>.
          </h2>
          <p className="mt-5 font-body text-white/65 leading-relaxed">
            Everything you need for a safe, hygienic and motivating training
            experience — right inside Leo Fitness Centre, Electronic City Phase 1.
          </p>

          <div className="mt-8 relative aspect-[4/3] overflow-hidden border border-white/10">
            <img
              src={IMAGES.interiorBlue}
              alt="fitness equipment gym Electronic City - cardio and free-weights area"
              loading="lazy"
              className="w-full h-full object-cover"
              style={{ filter: "brightness(1.08) saturate(1.1)" }}
            />
          </div>
        </div>

        <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-4 md:gap-5">
          {ITEMS.map((it, i) => (
            <li
              key={it.title}
              data-testid={`facility-${i}`}
              className="group bg-[#121212] border border-white/10 p-6 md:p-7 transition-all hover:border-[#F5B800] hover:-translate-y-1"
            >
              <div className="w-12 h-12 grid place-items-center bg-[#F5B800]/10 border border-[#F5B800]/30 text-[#F5B800]">
                <it.icon size={22} />
              </div>
              <h3 className="font-heading text-lg md:text-xl text-white mt-5">
                {it.title}
              </h3>
              <p className="mt-2 font-body text-sm text-white/60 leading-relaxed">
                {it.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
