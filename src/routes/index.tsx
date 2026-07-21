import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logoSrc from "@/assets/gleam-logo.png";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const PHONE = "214-810-5443";
const PHONE_TEL = "+12148105443";
const EMAIL = "gleamcleaningllc313@gmail.com";
const INSTAGRAM = "https://instagram.com/_gleamcleaningservices_";

const SERVICES = [
  {
    title: "Deep Cleaning",
    desc: "Top-to-bottom refresh that reaches every corner, baseboard, and blind. Perfect for a seasonal reset.",
    icon: "✦",
  },
  {
    title: "Move-In / Move-Out",
    desc: "Hand over the keys with confidence. We leave the space spotless so you can start fresh — or get your deposit back.",
    icon: "◈",
  },
  {
    title: "Airbnb Turnovers",
    desc: "Fast, five-star ready turnovers between guests. Fresh linens, sparkling bathrooms, and a hotel-caliber finish.",
    icon: "☁",
  },
  {
    title: "After-Party Cleanup",
    desc: "Enjoyed the night? Let us handle the morning. Full cleanup so your home looks like the party never happened.",
    icon: "✧",
  },
];

const GALLERY = [g1, g2, g3, g4, g5, g6];

function Bubbles() {
  const bubbles = Array.from({ length: 18 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bubbles.map((_, i) => {
        const size = 20 + Math.random() * 90;
        const left = Math.random() * 100;
        const delay = Math.random() * 12;
        const duration = 12 + Math.random() * 14;
        return (
          <span
            key={i}
            className="animate-bubble absolute bottom-[-120px] rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              background:
                "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(107,174,232,0.35) 55%, rgba(30,58,138,0.15) 100%)",
              boxShadow: "inset 0 0 20px rgba(255,255,255,0.6)",
            }}
          />
        );
      })}
    </div>
  );
}

function Sparkle({ className = "", size = 18, delay = 0 }: { className?: string; size?: number; delay?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`animate-sparkle text-brand ${className}`}
      style={{ animationDelay: `${delay}s` }}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" />
    </svg>
  );
}

function Index() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/70 border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <img src={logoSrc} alt="Gleam Cleaning Services" className="h-10 w-auto" />
            <span className="hidden sm:block font-semibold tracking-tight text-brand-deep">
              Gleam Cleaning
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-brand-deep transition">Services</a>
            <a href="#gallery" className="hover:text-brand-deep transition">Gallery</a>
            <a href="#about" className="hover:text-brand-deep transition">About</a>
            <a href="#contact" className="hover:text-brand-deep transition">Contact</a>
          </nav>
          <a
            href={`tel:${PHONE_TEL}`}
            className="rounded-full bg-brand-deep px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/20 hover:bg-brand transition-all hover:scale-105"
          >
            Get a Free Quote
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="top"
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #eaf3fc 0%, #ffffff 55%, #ffffff 100%)",
        }}
      >
        <Bubbles />
        <Sparkle className="absolute top-24 left-[8%]" size={24} delay={0} />
        <Sparkle className="absolute top-40 right-[12%]" size={30} delay={1.2} />
        <Sparkle className="absolute bottom-24 left-[20%]" size={18} delay={2} />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:py-32">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-white/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-deep uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
              First-Time Client Discount Available
            </span>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-brand-deep sm:text-6xl lg:text-7xl">
              Where cleaning<br />
              meets <span className="text-brand italic font-serif">perfection</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              Reliable, detail-oriented residential cleaning across the Dallas–Fort Worth area.
              A clean home brings peace of mind — let us take care of it so you can focus on what matters most.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${PHONE_TEL}`}
                className="group inline-flex items-center gap-2 rounded-full bg-brand-deep px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-deep/25 hover:bg-brand transition-all hover:-translate-y-0.5"
              >
                Call {PHONE}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/60 px-7 py-3.5 text-sm font-semibold text-slate-700 hover:border-brand-deep hover:text-brand-deep transition"
              >
                Explore Services
              </a>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <span className="text-brand">★★★★★</span>
                <span>DFW-based</span>
              </div>
              <div className="h-4 w-px bg-slate-300" />
              <span>Fully insured</span>
              <div className="h-4 w-px bg-slate-300" />
              <span>Eco-friendly options</span>
            </div>
          </div>

          <div className="relative animate-float">
            <div
              className="absolute -inset-8 rounded-full opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(107,174,232,0.5), transparent 70%)",
              }}
            />
            <div className="relative flex items-center justify-center">
              <img
                src={logoSrc}
                alt="Gleam Cleaning Services logo"
                className="relative w-full max-w-md drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">What we do</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-deep sm:text-5xl">
              Cleaning services, done right.
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Every service comes with the same promise: attention to detail and a space that feels genuinely fresh.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand/10 hover:border-brand/30"
              >
                <div
                  className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle, rgba(107,174,232,0.4), transparent)" }}
                />
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-2xl text-brand-deep">
                    {s.icon}
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-brand-deep">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative overflow-hidden bg-brand-soft/40 py-24 sm:py-28">
        <Sparkle className="absolute top-16 right-[10%]" size={22} delay={0.5} />
        <Sparkle className="absolute bottom-16 left-[8%]" size={18} delay={1.8} />
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">Why Gleam</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-deep sm:text-5xl">
              A clean home brings peace of mind.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-slate-700 lg:col-span-3">
            <p>
              We're proud to provide reliable, detail-oriented residential cleaning services throughout the
              Dallas–Fort Worth area. From routine tidy-ups to full deep cleans, every visit is treated with the
              same care we'd give our own home.
            </p>
            <p>
              At Gleam, we believe your space should feel as good as it looks. Let us handle the cleaning so
              you can focus on what matters most.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-4">
              {[
                { k: "100%", v: "Satisfaction focus" },
                { k: "DFW", v: "& surrounding areas" },
                { k: "5★", v: "Detail-first service" },
              ].map((stat) => (
                <div key={stat.v} className="border-l-2 border-brand pl-4">
                  <div className="font-display text-3xl font-bold text-brand-deep">{stat.k}</div>
                  <div className="mt-1 text-sm text-slate-600">{stat.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">Our work</p>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-brand-deep sm:text-5xl">
                Spaces we've made shine.
              </h2>
              <p className="mt-4 text-slate-600">
                A growing showcase of the homes we care for. Follow us on Instagram for the latest.
              </p>
            </div>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-brand-deep hover:text-brand transition"
            >
              @_gleamcleaningservices_ →
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
            {GALLERY.map((src, i) => (
              <button
                key={i}
                onClick={() => setLightbox(i)}
                className={`group relative overflow-hidden rounded-2xl bg-slate-100 ${
                  i === 0 || i === 3 ? "row-span-2 aspect-[3/4]" : "aspect-square"
                }`}
              >
                <img
                  src={src}
                  alt={`Gleam cleaning work ${i + 1}`}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            Gallery growing — new photos added regularly.
          </p>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section
        id="contact"
        className="relative overflow-hidden py-24 sm:py-28"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.32 0.14 265) 0%, oklch(0.42 0.16 258) 100%)",
        }}
      >
        <Bubbles />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Ready for a space that <span className="italic font-serif text-sky-200">gleams</span>?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-sky-100">
            Call or text for your FREE quote and book your cleaning today. Ask about our first-time client discount.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6">
            <a
              href={`tel:${PHONE_TEL}`}
              className="group rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 text-left transition hover:bg-white/20"
            >
              <div className="text-xs font-semibold uppercase tracking-widest text-sky-200">Call or text</div>
              <div className="mt-2 font-display text-2xl font-bold text-white group-hover:translate-x-1 transition-transform">
                {PHONE}
              </div>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="group rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 text-left transition hover:bg-white/20"
            >
              <div className="text-xs font-semibold uppercase tracking-widest text-sky-200">Email us</div>
              <div className="mt-2 font-display text-lg font-semibold text-white break-all group-hover:translate-x-1 transition-transform">
                {EMAIL}
              </div>
            </a>
          </div>

          <a
            href={`tel:${PHONE_TEL}`}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-brand-deep shadow-2xl hover:scale-105 transition-transform"
          >
            Get My Free Quote →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="flex items-center gap-3">
            <img src={logoSrc} alt="" className="h-9 w-auto" />
            <div>
              <div className="font-display font-semibold text-brand-deep">Gleam Cleaning Services</div>
              <div className="text-xs text-slate-500">Where cleaning meets perfection. · DFW & surrounding areas</div>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-600">
            <a href={`tel:${PHONE_TEL}`} className="hover:text-brand-deep transition">{PHONE}</a>
            <a href={`mailto:${EMAIL}`} className="hover:text-brand-deep transition">Email</a>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="hover:text-brand-deep transition">
              Instagram
            </a>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-7xl px-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Gleam Cleaning Services. All rights reserved.
        </div>
      </footer>

      {/* LIGHTBOX */}
      {lightbox !== null && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deep/90 backdrop-blur-md p-6 animate-fade-up"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white text-3xl hover:scale-110 transition"
            aria-label="Close"
          >
            ×
          </button>
          <img
            src={GALLERY[lightbox]}
            alt="Gallery view"
            className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
