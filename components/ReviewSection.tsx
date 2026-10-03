"use client";

/**
 * Reviews — animated dual-marquee testimonials
 * Stack: Next.js (App Router) + React + TailwindCSS + framer-motion + lucide-react
 * Install: npm i framer-motion lucide-react
 *
 * Two rows auto-scroll in opposite directions, each duplicated for a
 * seamless loop. Hover pauses the row under the cursor so people can read.
 * Swap REVIEWS with real client testimonials before shipping — these are
 * placeholders, not real people.
 *
 * Usage:
 *   import ReviewsSection from "@/components/ReviewsSection";
 *   <ReviewsSection />
 */

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

type Review = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
};

const REVIEWS: Review[] = [
  {
    name: "Aditi Rao",
    role: "Founder, Lumen Skincare",
    quote: "Our organic traffic tripled in four months. The SEO work here is genuinely the real deal, not just reports.",
    rating: 5,
    avatar: "https://i.pravatar.cc/64?img=47",
  },
  {
    name: "Marcus Webb",
    role: "CMO, Northpeak",
    quote: "PPC spend went down, conversions went up. First agency that actually treated ROAS like it mattered.",
    rating: 5,
    avatar: "https://i.pravatar.cc/64?img=14",
  },
  {
    name: "Priya Desai",
    role: "Founder, Studio Bloom",
    quote: "The social strategy finally gave our brand a real voice. Engagement is up 4x since we started.",
    rating: 4,
    avatar: "https://i.pravatar.cc/64?img=32",
  },
  {
    name: "James Okafor",
    role: "Head of Growth, Fintra",
    quote: "CRO work alone paid for the entire retainer in the first six weeks. Sharp, data-first team.",
    rating: 5,
    avatar: "https://i.pravatar.cc/64?img=6",
  },
  {
    name: "Sana Malik",
    role: "Founder, Clove & Co",
    quote: "Influencer campaigns felt authentic instead of forced — our audience actually noticed the difference.",
    rating: 5,
    avatar: "https://i.pravatar.cc/64?img=25",
  },
  {
    name: "Leo Fischer",
    role: "Marketing Director, Vantpoint",
    quote: "Clear communication, sharp strategy, zero fluff. Exactly what we needed after two agencies that overpromised.",
    rating: 4,
    avatar: "https://i.pravatar.cc/64?img=51",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i < count ? "fill-[#FF7A2E] text-[#FF7A2E]" : "fill-transparent text-white/15"}`}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="group relative w-[310px] shrink-0 rounded-2xl border border-white/8 bg-white/[0.02] p-5 transition-all hover:border-[#FF7A2E]/30 hover:bg-white/[0.04] hover:shadow-[0_0_40px_-14px_rgba(255,122,46,0.55)] sm:w-[350px]">
      <Quote className="mb-3 h-5 w-5 text-[#FF7A2E]/40" />
      <p className="text-sm leading-relaxed text-white/75">{review.quote}</p>

      <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={review.avatar} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-white/10" />
          <div>
            <p className="text-sm font-medium text-white">{review.name}</p>
            <p className="text-xs text-white/40">{review.role}</p>
          </div>
        </div>
        <Stars count={review.rating} />
      </div>
    </div>
  );
}

function MarqueeRow({
  reviews,
  direction = "left",
  duration = 40,
}: {
  reviews: Review[];
  direction?: "left" | "right";
  duration?: number;
}) {
  const row = [...reviews, ...reviews];
  return (
    <div className="group/row relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0A0503] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0A0503] to-transparent sm:w-28" />

      <motion.div
        className="flex gap-5"
        animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        style={{ willChange: "transform" }}
        whileHover={{ transition: { duration: 0 } }}
      >
        {row.map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} review={r} />
        ))}
      </motion.div>
    </div>
  );
}

export default function ReviewsSection() {
  const rowA = REVIEWS.slice(0, 3);
  const rowB = REVIEWS.slice(3, 6);

  return (
    <section className="relative overflow-hidden bg-[#0A0503] py-20 font-sans text-white sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#FF7A2E]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col items-center gap-3 text-center"
        >
          <span className="relative inline-flex items-center gap-2 rounded-full border border-[#FF7A2E]/30 bg-[#FF7A2E]/5 px-4 py-1.5 text-xs font-medium text-[#FF9F5C]">
            <motion.span
              className="absolute inset-0 rounded-full"
              animate={{ boxShadow: ["0 0 0px rgba(255,122,46,0)", "0 0 16px rgba(255,122,46,0.5)", "0 0 0px rgba(255,122,46,0)"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <Star className="h-3 w-3 fill-[#FF7A2E] text-[#FF7A2E]" />
            4.9/5 from 300+ brands
          </span>

          <h2
            className="text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ textShadow: "0 0 30px rgba(255,122,46,0.3)" }}
          >
            Results people
            <span className="bg-gradient-to-r from-[#FF7A2E] to-[#FFB273] bg-clip-text text-transparent"> talk about</span>
          </h2>
          <p className="max-w-md text-sm text-white/50 sm:text-base">
            No cherry-picked screenshots — just what clients say once the numbers come in.
          </p>
        </motion.div>
      </div>

      <div className="flex flex-col gap-5">
        <MarqueeRow reviews={rowA} direction="left" duration={40} />
        <MarqueeRow reviews={rowB} direction="right" duration={44} />
      </div>
    </section>
  );
}