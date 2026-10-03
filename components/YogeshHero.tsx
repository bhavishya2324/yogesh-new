"use client";

/**
 * "promote." — Digital Marketing Hero (reference-matched)
 * Stack: Next.js (App Router) + React + TailwindCSS + framer-motion + lucide-react
 * Install: npm i framer-motion lucide-react
 *
 * IMAGE SLOT (per your request): instead of an SVG illustration, the center
 * visual is a real <Image>. Drop your photo/render at:
 *   public/hero-person.png
 * (any photo works — a portrait, a product shot, a team photo — the glow
 * ring and floating icons are positioned to frame whatever you put there).
 * If that file doesn't exist yet, it'll just show a broken-image icon until
 * you add one — nothing else breaks.
 *
 * Usage:
 *   import MarketingHero from "@/components/MarketingHero";
 *   <MarketingHero />
 */

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, animate } from "framer-motion";
import { ArrowUpRight, Play, TrendingUp } from "lucide-react";

const navLinks = ["Home", "Services", "Contact"];

// ---- inline brand-ish icons (lucide dropped these for trademark reasons) ----
function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" />
    </svg>
  );
}
function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.55 4.78 5.86V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9z" />
    </svg>
  );
}

// ---- floating icon badge, orbits gently around its own axis ----
function FloatIcon({
  icon: Icon,
  className,
  delay = 0,
  color = "#FF8A3D",
}: {
  icon: React.ComponentType<{ className?: string }>;
  className: string;
  delay?: number;
  color?: string;
}) {
  return (
    <motion.div
      className={`absolute flex h-14 w-14 items-center justify-center rounded-2xl border backdrop-blur-sm ${className}`}
      style={{ borderColor: `${color}55`, background: `${color}1A`, color }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -10, 0],
      }}
      transition={{
        opacity: { duration: 0.5, delay },
        scale: { duration: 0.5, delay },
        y: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay },
      }}
    >
      <span
        className="absolute inset-0 rounded-2xl blur-md"
        style={{ background: `${color}40` }}
      />
      <Icon className="relative h-6 w-6" />
    </motion.div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [to]);
  return (
    <span>
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const avatars = [
  "https://i.pravatar.cc/64?img=13",
  "https://i.pravatar.cc/64?img=25",
  "https://i.pravatar.cc/64?img=45",
  "https://i.pravatar.cc/64?img=8",
];

export default function MarketingHero() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-[#0A0503] font-sans text-white">
      {/* warm aurora backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute right-[-10%] top-[-15%] h-[700px] w-[700px] rounded-full opacity-60 blur-[110px]"
          style={{ background: "radial-gradient(circle, #FF6A00 0%, #7A2E00 55%, transparent 75%)" }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0503]/40 to-[#0A0503]" />
      </div>

      {/* ---------- Nav ---------- */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10"
      >
        <div className="flex items-center gap-1.5">
          <span className="text-lg font-bold tracking-tight">YOGESH MARKETING EXPERT</span>
          <span className="text-lg font-bold text-[#FF7A2E]">.</span>
        </div>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l, i) => (
            <a
              key={l}
              href={
                l.toLowerCase() === "home"
                  ? "/"
                  : l.toLowerCase() === "services"
                    ? "/"
                    : l.toLowerCase() === "contact"
                      ? "/contact"
                      : `#${l.toLowerCase().replace(/\s+/g, "-")}`
              }
              className={`text-sm font-medium transition-colors ${
                i === 0 ? "text-white" : "text-white/50 hover:text-white"
              }`}
            >
              {l}
            </a>
          ))}
        </nav>

        <a
          href="/contact"
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10"
        >
          Get Free Audit
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </motion.header>

      {/* ---------- Content ---------- */}
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-20 pt-8 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:pt-14">
        {/* left copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
            Strategy <span className="mx-1.5 text-[#FF7A2E]">×</span> Creativity{" "}
            <span className="mx-1.5 text-[#FF7A2E]">×</span> Results
          </p>

          <h1 className="mt-4 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Digital
            <br />
            Marketing
            <br />
            Built for
            <br />
            <span
              className="bg-gradient-to-r from-[#FF7A2E] to-[#FFB273] bg-clip-text text-transparent"
              style={{ filter: "drop-shadow(0 0 24px rgba(255,122,46,0.4))" }}
            >
              Real Growth
            </span>
          </h1>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55 sm:text-base">
            We help brands get seen, get clicks, and get customers with
            data-driven digital marketing strategies that actually work.
          </p>

          <div className="mt-7 flex items-center gap-5">
            <a
             href="tel:8827884271"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_0_30px_-8px_rgba(255,122,46,0.7)] transition-transform hover:scale-[1.03]"
            >
              Contact now
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
         
          </div>

          {/* stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex items-center gap-8"
          >
            {[
              { to: 250, suffix: "+", label: "Happy Clients" },
              { to: 10, suffix: "+", label: "Years of Experience" },
              { to: 1, suffix: "M+", label: "Leads Generated" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-extrabold">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-0.5 max-w-[90px] text-[11px] leading-tight text-white/40">{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* avatar trust row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-6 flex items-center gap-3"
          >
            <div className="flex -space-x-2.5">
              {avatars.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="h-8 w-8 rounded-full border-2 border-[#0A0503] object-cover"
                />
              ))}
            </div>
            <p className="text-xs text-white/50">
              Trusted by <span className="font-semibold text-white">250+</span> brands worldwide
            </p>
          </motion.div>
        </motion.div>

        {/* right: image slot + floating platform icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto aspect-square w-full max-w-[420px]"
        >
          {/* glow ring behind the image */}
          <motion.div
            className="absolute inset-6 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,122,46,0.5) 0%, transparent 70%)" }}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* the image itself — swap public/hero-person.png for your photo */}
          <div className="absolute inset-8 overflow-hidden rounded-[1.5rem] border border-white/10">
            <Image
              src="/yogesh1.jpeg"
              alt="Marketing expert"
              fill
              sizes="420px"
              className="object-cover"
              priority
            />
          </div>

          {/* floating icons around it */}
          <FloatIcon icon={InstagramIcon} className="left-0 top-10" delay={0.2} color="#FF7A2E" />
          <FloatIcon icon={LinkedinIcon} className="right-2 top-0" delay={0.5} color="#4FA8FF" />
          <FloatIcon icon={TrendingUp} className="bottom-8 right-[-8px]" delay={0.8} color="#7A6BFF" />
        </motion.div>
      </div>

      {/* side captions like the reference's "MORE VISIBILITY..." text */}
      <div className="pointer-events-none absolute right-8 top-1/3 z-10 hidden max-w-[160px] text-right text-xs leading-relaxed text-white/50 xl:block">
        <p className="font-semibold text-white/80">
          More visibility. Stronger brands. Higher revenue.
        </p>
        <div className="my-2 ml-auto h-px w-10 bg-[#FF7A2E]" />
        <p>From strategy to execution, we turn ideas into measurable growth.</p>
      </div>
    </section>
  );
}