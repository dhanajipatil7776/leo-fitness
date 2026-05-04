import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { GYM, NAV_LINKS } from "../../lib/constants";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 flex items-center justify-between h-16 md:h-20">
        <button
          onClick={() => handleNav("home")}
          data-testid="navbar-logo"
          className="flex items-center gap-2 group"
          aria-label="Leo Fitness Centre home"
        >
          <span className="w-9 h-9 md:w-10 md:h-10 grid place-items-center bg-[#F5B800] text-[#0B0B0D] font-display text-2xl md:text-3xl">
            L
          </span>
          <span className="font-heading text-white text-base md:text-lg tracking-wider">
            LEO <span className="text-[#F5B800]">FITNESS</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              data-testid={`nav-link-${link.id}`}
              className="font-heading text-sm tracking-wider text-white/80 hover:text-white transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#F5B800] hover:after:w-full after:transition-[width] after:duration-300"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${GYM.phoneRaw}`}
            data-testid="navbar-phone"
            className="font-heading text-sm tracking-wider text-white/70 hover:text-white inline-flex items-center gap-2"
          >
            <Phone size={16} className="text-[#F5B800]" />
            {GYM.phone}
          </a>
          <a
            href={GYM.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="navbar-cta-join"
            className="cta-red !py-3 !px-5 text-sm"
          >
            Join Now
          </a>
        </div>

        <button
          className="md:hidden text-white p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          data-testid="navbar-mobile-toggle"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10"
          data-testid="navbar-mobile-menu"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                data-testid={`nav-mobile-link-${link.id}`}
                className="text-left font-heading text-lg tracking-wider text-white/80 hover:text-[#F5B800] transition-colors"
              >
                {link.label}
              </button>
            ))}
            <a
              href={GYM.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="navbar-mobile-cta"
              className="cta-red mt-2 justify-center"
            >
              Join Now on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
