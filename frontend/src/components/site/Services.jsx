import {
  Flower2,
  Music,
  Dumbbell,
  Activity,
  UserCheck,
  Users,
  Cable,
  Bomb,
  ArrowUpRight,
} from "lucide-react";
import { GYM } from "../../lib/constants";

const SERVICES = [
  {
    icon: Flower2,
    title: "Yoga",
    desc: "Mindful sessions for flexibility, balance and stress relief.",
  },
  {
    icon: Music,
    title: "Zumba",
    desc: "High-energy dance workouts to torch calories and have fun.",
  },
  {
    icon: Dumbbell,
    title: "CrossFit Training",
    desc: "Functional, intense workouts that build power and endurance.",
  },
  {
    icon: Activity,
    title: "General Fitness",
    desc: "All-round strength and cardio plans for everyday fitness.",
  },
  {
    icon: UserCheck,
    title: "Personal Training",
    desc: "1-on-1 coaching with certified trainers and custom plans.",
  },
  {
    icon: Users,
    title: "Group Classes",
    desc: "Train together, stay motivated with energetic group sessions.",
  },
  {
    icon: Cable,
    title: "TRX Training",
    desc: "Suspension training that builds total-body core strength.",
  },
  {
    icon: Bomb,
    title: "Kettlebell Training",
    desc: "Explosive kettlebell workouts for power, grip and conditioning.",
  },
];

export const Services = () => {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative bg-[#0F0F0F] py-24 md:py-32 border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="inline-flex items-center gap-3 font-heading text-xs tracking-[0.3em] text-[#F5B800] mb-4">
              <span className="divider-red !w-8 !h-[2px]" /> WHAT WE OFFER
            </span>
            <h2
              data-testid="services-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[0.95] max-w-2xl"
            >
              Trainings Built<br />For <span className="text-[#F5B800]">Every Goal</span>.
            </h2>
          </div>
          <a
            href={GYM.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="services-cta-whatsapp"
            className="cta-outline self-start"
          >
            Book a Free Trial <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              data-testid={`service-card-${i}`}
              className="group relative bg-[#141414] border border-white/10 p-6 md:p-7 transition-all duration-300 hover:border-[#F5B800] hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 grid place-items-center bg-[#F5B800]/10 border border-[#F5B800]/30 text-[#F5B800]">
                  <s.icon size={20} />
                </div>
                <span className="font-display text-2xl text-white/10 group-hover:text-[#F5B800]/30 transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="font-heading text-lg md:text-xl text-white mt-6 leading-tight">
                {s.title}
              </h3>
              <p className="mt-2 font-body text-sm text-white/60 leading-relaxed">
                {s.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
