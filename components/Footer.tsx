"use client";

/**
 * Footer — minimalist, modern-site style
 * Stack: Next.js (App Router) + React + TailwindCSS + lucide-react
 * Install: npm i lucide-react   (framer-motion optional, used only for fade-in)
 *
 * Pattern: one big "ready to start?" block up top (the thing most current
 * marketing/SaaS sites lead with), then a clean, sparse link layout —
 * no background clutter, no heavy borders, lots of whitespace.
 *
 * Usage:
 *   import Footer from "@/components/Footer";
 *   <Footer />
 */

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const columns = [

  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service"],
  },
];

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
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
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M4 4l7.2 9.2L4.3 20h2l6-6.6L17 20h3l-7.5-9.6L19.4 4h-2l-5.6 6.1L8 4H4z" fill="currentColor" />
    </svg>
  );
}

const socials = [
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
  { icon: XIcon, label: "X / Twitter", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0503] font-sans text-white">
      {/* ---------- CTA block ---------- */}
      <div className="border-b border-white/8 px-6 py-20 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center"
        >
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Ready to grow
            <br />
            <span className="bg-gradient-to-r from-[#FF7A2E] to-[#FFB273] bg-clip-text text-transparent">
              something real?
            </span>
          </h2>
          <p className="max-w-md text-sm text-white/50 sm:text-base">
            Tell us about your brand — we'll tell you exactly how we'd grow it.
          </p>
          <a
            href="tel:8827884271"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_30px_-8px_rgba(255,122,46,0.6)] transition-transform hover:scale-[1.03]"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>

      {/* ---------- links ---------- */}
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10">
        <div className="flex flex-col gap-12 sm:flex-row sm:justify-between">
          {/* brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold tracking-tight">YOGESH MARKETING EXPERT</span>
              <span className="text-lg font-bold text-[#FF7A2E]">.</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/40">
              Digital marketing built for real growth — strategy, creativity, and
              results that compound.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors hover:border-[#FF7A2E]/40 hover:text-[#FF7A2E]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/35">
                  {col.title}
                </p>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-white/55 transition-colors hover:text-white">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- bottom bar ---------- */}
      <div className="border-t border-white/8 px-6 py-5 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} YOGESH MARKETING EXPERT. All rights reserved.</p>
          <p>Made with care, somewhere between strategy and creativity.</p>
        </div>
      </div>
    </footer>
  );
}