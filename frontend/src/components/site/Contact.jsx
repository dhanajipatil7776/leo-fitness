import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
  Phone,
  MapPin,
  Clock,
  Navigation,
  Send,
  MessageCircle,
} from "lucide-react";
import { GYM } from "../../lib/constants";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const GOALS = [
  { v: "weight-loss", l: "Weight Loss" },
  { v: "strength", l: "Strength" },
  { v: "cardio", l: "Cardio" },
  { v: "personal-training", l: "Personal Training" },
  { v: "general", l: "General Fitness" },
];

export const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    goal: "general",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Name and phone are required");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/leads`, form);
      toast.success("Got it! We'll call you back within 24 hours.");
      setForm({ name: "", phone: "", email: "", goal: "general", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please WhatsApp us instead.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative bg-[#0F0F0F] py-24 md:py-32 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-3 font-heading text-xs tracking-[0.3em] text-[#F5B800] mb-4">
            <span className="divider-red !w-8 !h-[2px]" /> GET IN TOUCH
          </span>
          <h2
            data-testid="contact-heading"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[0.95]"
          >
            Book Your <span className="text-[#F5B800]">Free Trial</span> Today
          </h2>
          <p className="mt-5 font-body text-white/65">
            Visit our gym in Electronic City Phase 1 Bangalore or drop your
            details — we'll call you back within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Form */}
          <form
            onSubmit={submit}
            data-testid="lead-form"
            className="lg:col-span-3 bg-[#121212] border border-white/10 p-6 md:p-10"
          >
            <h3 className="font-heading text-2xl text-white mb-6">
              Free Trial Form
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-heading text-[11px] tracking-widest text-white/55 mb-2">
                  FULL NAME *
                </label>
                <input
                  type="text"
                  className="gym-input"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your name"
                  data-testid="lead-input-name"
                  required
                />
              </div>
              <div>
                <label className="block font-heading text-[11px] tracking-widest text-white/55 mb-2">
                  PHONE *
                </label>
                <input
                  type="tel"
                  className="gym-input"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="+91 9XXXXXXXXX"
                  data-testid="lead-input-phone"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-heading text-[11px] tracking-widest text-white/55 mb-2">
                  EMAIL (OPTIONAL)
                </label>
                <input
                  type="email"
                  className="gym-input"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@email.com"
                  data-testid="lead-input-email"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-heading text-[11px] tracking-widest text-white/55 mb-2">
                  GOAL
                </label>
                <select
                  className="gym-input"
                  value={form.goal}
                  onChange={update("goal")}
                  data-testid="lead-input-goal"
                >
                  {GOALS.map((g) => (
                    <option key={g.v} value={g.v} className="bg-[#0F0F0F]">
                      {g.l}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block font-heading text-[11px] tracking-widest text-white/55 mb-2">
                  MESSAGE
                </label>
                <textarea
                  className="gym-input min-h-[110px] resize-none"
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell us about your fitness goal..."
                  data-testid="lead-input-message"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={loading}
                data-testid="lead-submit"
                className="cta-red disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send size={16} />
                {loading ? "Sending…" : "Book Free Trial"}
              </button>
              <a
                href={GYM.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-whatsapp"
                className="cta-outline"
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
          </form>

          {/* Info + Map */}
          <aside className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-[#121212] border border-white/10 p-6 md:p-8">
              <h3 className="font-heading text-xl text-white mb-5">
                Visit Us
              </h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#F5B800] mt-1 shrink-0" />
                  <div>
                    <div className="font-heading text-[11px] tracking-widest text-white/55">
                      ADDRESS
                    </div>
                    <div className="font-body text-white/85 mt-1">
                      {GYM.address}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-[#F5B800] mt-1 shrink-0" />
                  <div>
                    <div className="font-heading text-[11px] tracking-widest text-white/55">
                      PHONE
                    </div>
                    <a
                      href={`tel:${GYM.phoneRaw}`}
                      className="font-body text-white/85 mt-1 hover:text-[#F5B800] transition-colors block"
                      data-testid="contact-phone-link"
                    >
                      {GYM.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={18} className="text-[#F5B800] mt-1 shrink-0" />
                  <div>
                    <div className="font-heading text-[11px] tracking-widest text-white/55">
                      TIMINGS
                    </div>
                    <div className="font-body text-white/85 mt-1 space-y-0.5">
                      <div>
                        <span className="text-white/55">Morning</span>{" "}
                        {GYM.timings.morning}
                      </div>
                      <div>
                        <span className="text-white/55">Evening</span>{" "}
                        {GYM.timings.evening}
                      </div>
                    </div>
                  </div>
                </li>
              </ul>

              <a
                href={GYM.directions}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="get-directions-btn"
                className="cta-red w-full justify-center mt-7"
              >
                <Navigation size={16} /> Get Directions
              </a>
            </div>

            <div className="relative overflow-hidden border border-white/10 bg-[#121212]">
              <iframe
                title="Leo Fitness Centre - Electronic City Phase 1 Bangalore Map"
                src={GYM.mapEmbed}
                width="100%"
                height="300"
                style={{ border: 0, filter: "grayscale(0.4) contrast(1.1) invert(0.05)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                data-testid="contact-map"
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
