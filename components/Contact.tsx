"use client";

/**
 * Contact — "promote." theme
 * Stack: Next.js (App Router) + React + TailwindCSS + framer-motion + lucide-react
 * Install: npm i framer-motion lucide-react
 *
 * Email delivery: Web3Forms (free, no backend). Setup:
 *   1. https://web3forms.com -> enter your email -> get a free Access Key
 *   2. Paste it below into WEB3FORMS_ACCESS_KEY
 *
 * Usage:
 *   import ContactSection from "@/components/ContactSection";
 *   <ContactSection />
 */

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, Loader2, CheckCircle2, XCircle, Calendar } from "lucide-react";

// Replace with your own free key from https://web3forms.com
const WEB3FORMS_ACCESS_KEY = "c19baa94-218b-496c-aa27-e85f425fbb5b";

type Status = "idle" | "sending" | "success" | "error";

const infoCards = [
  { icon: Mail, label: "Email us", value: "yogeshsen707@gmail.com" },
  { icon: Phone, label: "Call us", value: "+91 8827884271" },
  { icon: MapPin, label: "Studio", value: "Jhansi, Uttar Pradesh, India" },
];

export default function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error — please check your connection and try again.");
    }
  }

  return (
    <section className="relative overflow-hidden bg-[#0A0503] py-20 font-sans text-white sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#FF7A2E]/10 blur-[140px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7A2E]/30 bg-[#FF7A2E]/5 px-4 py-1.5 text-xs font-medium text-[#FF9F5C]">
            Get in touch
          </span>
          <h1
            className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ textShadow: "0 0 30px rgba(255,122,46,0.3)" }}
          >
            Let's build something
            <span className="bg-gradient-to-r from-[#FF7A2E] to-[#FFB273] bg-clip-text text-transparent"> real</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/50 sm:text-base">
            Tell us about your brand and goals — a real strategist replies, not a bot.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            {infoCards.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-4 transition-all hover:border-[#FF7A2E]/30 hover:bg-white/[0.04]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF7A2E]/10 text-[#FF7A2E] transition-colors group-hover:bg-[#FF7A2E]/20">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-white/40">{label}</p>
                  <p className="text-sm font-medium text-white">{value}</p>
                </div>
              </div>
            ))}

            <a
              href="https://calendly.com/noxizfromfuture"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-[#FF7A2E]/30 bg-gradient-to-br from-[#FF7A2E]/15 to-transparent p-4 transition-all hover:border-[#FF7A2E]/50"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF7A2E] text-black">
                <Calendar className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">Schedule a call</p>
                <p className="text-xs text-white/50">Book 30 minutes directly on our calendar</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-2xl border border-white/8 bg-white/[0.02] p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center gap-3 py-20 text-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-[#FF7A2E]" />
                  <p className="text-lg font-semibold">Message sent!</p>
                  <p className="max-w-xs text-sm text-white/50">
                    Thanks for reaching out — we'll get back to you within one business day.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-2 text-sm font-medium text-[#FF7A2E] hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-white/50">Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Your name"
                        className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/25 outline-none transition-colors focus:border-[#FF7A2E]/50"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-white/50">Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@email.com"
                        className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/25 outline-none transition-colors focus:border-[#FF7A2E]/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/50">Company (optional)</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Your brand or company"
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/25 outline-none transition-colors focus:border-[#FF7A2E]/50"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-white/50">What do you need help with?</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your goals..."
                      className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/25 outline-none transition-colors focus:border-[#FF7A2E]/50"
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 rounded-lg border border-[#FF6B6B]/30 bg-[#FF6B6B]/5 px-4 py-3 text-sm text-[#FF9B9B]">
                      <XCircle className="h-4 w-4 shrink-0" />
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white py-3.5 text-sm font-semibold text-black shadow-[0_0_25px_-6px_rgba(255,122,46,0.6)] transition-all hover:shadow-[0_0_40px_-6px_rgba(255,122,46,0.9)] disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
