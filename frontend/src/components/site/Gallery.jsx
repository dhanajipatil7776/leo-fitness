import { IMAGES } from "../../lib/constants";

const TILES = [
  {
    src: IMAGES.hero,
    alt: "group workout session at gym in Electronic City Bangalore",
    span: "lg:col-span-2 lg:row-span-2",
    height: "h-72 md:h-full",
  },
  {
    src: IMAGES.interiorWide,
    alt: "fitness equipment gym Electronic City - cardio and functional area",
    span: "lg:col-span-2",
    height: "h-72",
  },
  {
    src: IMAGES.interiorOrange,
    alt: "personal training gym Bangalore - cardio machines hall",
    span: "lg:col-span-1",
    height: "h-72",
  },
  {
    src: IMAGES.interiorBlue,
    alt: "gym in Electronic City Bangalore - treadmill and free-weights zone",
    span: "lg:col-span-1",
    height: "h-72",
  },
];

export const Gallery = () => {
  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="relative bg-[#0A0A0A] py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="mb-12 max-w-2xl">
          <span className="inline-flex items-center gap-3 font-heading text-xs tracking-[0.3em] text-[#F5B800] mb-4">
            <span className="divider-red !w-8 !h-[2px]" /> THE GYM FLOOR
          </span>
          <h2
            data-testid="gallery-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[0.95]"
          >
            Real Workouts.<br /><span className="text-[#F5B800]">Real Results.</span>
          </h2>
          <p className="mt-5 font-body text-white/60">
            A glimpse inside Leo Fitness Centre — spacious, modern and built
            for serious training.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 md:gap-4 lg:h-[640px]">
          {TILES.map((t, i) => (
            <figure
              key={i}
              data-testid={`gallery-tile-${i}`}
              className={`relative overflow-hidden bg-[#121212] border border-white/10 ${t.span} ${t.height}`}
            >
              <img
                src={t.src}
                alt={t.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                style={{ filter: "brightness(1.06) saturate(1.1) contrast(1.02)" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-4 font-heading text-[11px] tracking-widest text-white/85">
                LEO FITNESS · {String(i + 1).padStart(2, "0")}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
