"use client";

/**
 * "We Build Websites/Apps That Build Your Business" — showcase section
 * Stack: Next.js (App Router) + React + TailwindCSS + framer-motion + lucide-react
 * Install: npm i framer-motion lucide-react
 *
 * The reference uses a photoreal 3D chrome-tube render behind a laptop
 * mockup — per your ask, this rebuilds that idea entirely in animated SVG:
 * two flowing ribbon paths with a moving gradient stroke (like light
 * traveling through a glass tube), glowing orbs drifting along them, behind
 * a floating browser-window mockup built from CSS/SVG (not a photo).
 *
 * Usage:
 *   import BuildShowcaseSection from "@/components/BuildShowcaseSection";
 *   <BuildShowcaseSection />
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Palette, ShieldCheck, Play, ArrowUpRight } from "lucide-react";

const WORDS = ["Website", "Web App", "Mobile App"];

const TAGS = [
  { icon: Search, label: "SEO Friendly" },
  { icon: Palette, label: "UI/UX Design" },
  { icon: ShieldCheck, label: "Strong Security" },
];

// ---- animated flowing ribbon, SVG gradient stroke with moving dash offset ----
function FlowingRibbons() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 900 700"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="ribbon1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF7A2E" stopOpacity="0" />
          <stop offset="50%" stopColor="#FF7A2E" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFB273" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ribbon2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4FA8FF" stopOpacity="0" />
          <stop offset="50%" stopColor="#7A6BFF" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#4FA8FF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* faint static base paths, give the tube a "presence" even without the glow pass */}
      <path
        d="M -50 180 C 150 100, 250 340, 430 260 S 700 80, 950 220"
        stroke="rgba(255,122,46,0.12)"
        strokeWidth={3}
        fill="none"
      />
      <path
        d="M -50 480 C 180 560, 320 300, 500 400 S 760 620, 950 480"
        stroke="rgba(79,168,255,0.1)"
        strokeWidth={3}
        fill="none"
      />

      {/* animated glow pass traveling along the same paths */}
      <motion.path
        d="M -50 180 C 150 100, 250 340, 430 260 S 700 80, 950 220"
        stroke="url(#ribbon1)"
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
        strokeDasharray="260 900"
        animate={{ strokeDashoffset: [0, -1160] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
      <motion.path
        d="M -50 480 C 180 560, 320 300, 500 400 S 760 620, 950 480"
        stroke="url(#ribbon2)"
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
        strokeDasharray="220 900"
        animate={{ strokeDashoffset: [0, -1120] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
      />
    </svg>
  );
}

function CyclingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-block h-[1.15em] w-full min-w-[280px] overflow-hidden align-bottom sm:min-w-[380px]">
      <AnimatePresence mode="wait">
        <motion.span
          key={WORDS[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-r from-[#FF7A2E] to-[#FFB273] bg-clip-text text-transparent"
          style={{ filter: "drop-shadow(0 0 26px rgba(255,122,46,0.45))" }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// ---- futuristic browser mockup, pure CSS/SVG, no screenshot needed ----
function BrowserMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 6 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      style={{ perspective: 1200 }}
      className="relative mx-auto w-full max-w-[560px]"
    >
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-[#FF7A2E]/20 blur-3xl" />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D0805] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
        {/* browser chrome */}
        <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFC93C]/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2ED996]/60" />
          <div className="ml-3 flex-1 rounded-full bg-white/5 px-3 py-1 text-[10px] text-white/30">
            digiaidit.com
          </div>
        </div>

        {/* page content */}
        <div className="relative p-6">
          {/* faint concentric rings, echoes the reference's radial pattern */}
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full opacity-30"
            style={{
              background:
                "repeating-radial-gradient(circle, rgba(255,122,46,0.25) 0px, transparent 2px, transparent 10px)",
            }}
          />

          <div className="flex items-center gap-1.5 text-sm font-bold">
            <span className="text-[#FF7A2E]">digi</span>aid
          </div>

          <h3 className="mt-6 max-w-xs text-2xl font-bold leading-tight text-white">
            Empowering Businesses with Our{" "}
            <span className="text-[#FF7A2E]">Digital Services</span>
          </h3>

          <div className="mt-5 flex items-center gap-3">
            <motion.span
              whileHover={{ scale: 1.1 }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF7A2E] text-black"
            >
              <Play className="ml-0.5 h-3.5 w-3.5" />
            </motion.span>
            <p className="max-w-[220px] text-[11px] leading-relaxed text-white/35">
              We craft fast, secure, conversion-focused digital experiences for modern brands.
            </p>
          </div>

          <button className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/15">
            Get in Touch
            <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function BuildShowcaseSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A0503] py-20 font-sans text-white sm:py-28">
      <FlowingRibbons />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0503]/30 to-[#0A0503]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-[1.05fr_1fr]">
        {/* left copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-2xl font-medium text-white/70 sm:text-3xl">We Build</p>
          <h2 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            <CyclingWord />
          </h2>
          <p className="mt-1 text-2xl font-medium leading-tight text-white/70 sm:text-3xl">
            That Build Your <span className="font-extrabold text-white">Business</span>
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {TAGS.map(({ icon: Icon, label }, i) => (
              <motion.span
                key={label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-1.5 rounded-full bg-[#FF7A2E]/15 px-4 py-2 text-xs font-semibold text-[#FF9F5C] ring-1 ring-[#FF7A2E]/30"
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </motion.span>
            ))}
          </div>

          <motion.a
            href="/contact"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.55 }}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_0_30px_-8px_rgba(255,122,46,0.7)] transition-transform hover:scale-[1.03]"
          >
            Start Your Project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </motion.div>

        {/* right: browser mockup */}
        <BrowserMockup />
      </div>
    </section>
  );
}