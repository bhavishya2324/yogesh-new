"use client";

/**
 * Services — "promote." digital marketing services grid
 * Stack: Next.js (App Router) + React + TailwindCSS + framer-motion + lucide-react
 * Install: npm i framer-motion lucide-react
 *
 * Motion used:
 *   - Cards reveal on scroll (staggered, whileInView) rather than all at once
 *   - Each card tilts slightly toward the cursor on hover (3D-ish parallax)
 *     and its glow/icon animate in response — pure CSS transforms driven by
 *     mouse position, no extra library
 *   - A thin progress bar along the section top fills as you scroll through
 *     it (useScroll + useTransform), a common "reading progress" touch
 *   - The big number behind each card counts up when it scrolls into view
 *
 * Usage:
 *   import ServicesSection from "@/components/ServicesSection";
 *   <ServicesSection />
 */

import { useRef, useState, type MouseEvent } from "react";
import { motion, useScroll, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import {
  Search,
  MousePointerClick,
  Share2,
  Users,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const SERVICES = [
  {
    icon: Search,
    tag: "SEO",
    title: "Elevate Your Search Rankings",
    desc: "Top-tier Search Engine Optimization that improves rankings and boosts your website's visibility.",
  },
  {
    icon: MousePointerClick,
    tag: "PPC",
    title: "Boost Sales with PPC",
    desc: "Targeted Pay-Per-Click campaigns designed to drive instant traffic and maximize ROI.",
  },
  {
    icon: Share2,
    tag: "Social",
    title: "Maximize Impact on Social Media",
    desc: "Compelling content and meaningful interactions that build a loyal community around your brand.",
  },
  {
    icon: Users,
    tag: "Influencer",
    title: "Amplify Reach with Influencers",
    desc: "Connect your brand with the right influencers to create authentic, impactful campaigns.",
  },
  {
    icon: TrendingUp,
    tag: "CRO",
    title: "Boost ROI with CRO",
    desc: "Optimize your website to increase the percentage of visitors who take the action you want.",
  },
];

function Counter({ to }: { to: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);

  return (
    <motion.span
      ref={ref}
      onViewportEnter={() => {
        if (seen) return;
        setSeen(true);
        animate(0, to, {
          duration: 1,
          ease: "easeOut",
          onUpdate: (v) => setVal(Math.round(v)),
        });
      }}
    >
      {val.toString().padStart(2, "0")}
    </motion.span>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const Icon = service.icon;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (py - 0.5) * -8, y: (px - 0.5) * 8 });
    setGlow({ x: px * 100, y: py * 100 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.25s ease-out",
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] p-6"
    >
      {/* cursor-follow glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(240px circle at ${glow.x}% ${glow.y}%, rgba(255,122,46,0.15), transparent 70%)`,
        }}
      />

      {/* giant faded number, sits behind everything */}
      <span className="pointer-events-none absolute -right-2 -top-4 select-none font-[family-name:var(--font-display,ui-sans-serif)] text-7xl font-extrabold text-white/[0.04]">
        <Counter to={index + 1} />
      </span>

      <div className="relative">
        <motion.span
          whileHover={{ rotate: -8, scale: 1.08 }}
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF7A2E]/30 bg-[#FF7A2E]/10 text-[#FF7A2E] transition-colors group-hover:bg-[#FF7A2E]/20"
        >
          <Icon className="h-5 w-5" />
        </motion.span>

        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7A2E]">
          {service.tag}
        </p>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug text-white">{service.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-white/50">{service.desc}</p>

        <a
          href="#"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors group-hover:text-[#FF7A2E]"
        >
          Learn more
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* bottom border sweep on hover */}
      <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#FF7A2E] to-transparent transition-transform duration-400 group-hover:scale-x-100" />
    </motion.div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#0A0503] py-20 font-sans text-white sm:py-24">
      {/* scroll progress bar */}
      <div className="absolute inset-x-0 top-0 h-px bg-white/5">
        <motion.div className="h-full bg-gradient-to-r from-[#FF7A2E] to-[#FFB273]" style={{ width: progressWidth }} />
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF7A2E]/8 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7A2E]/30 bg-[#FF7A2E]/5 px-4 py-1.5 text-xs font-medium text-[#FF7A2E]">
            What we do
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Services built to
            <span className="bg-gradient-to-r from-[#FF7A2E] to-[#FFB273] bg-clip-text text-transparent"> move the needle</span>
          </h2>
          <p className="mt-3 text-sm text-white/50 sm:text-base">
            Every strategy is data-driven, every campaign is built to convert.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.tag} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}