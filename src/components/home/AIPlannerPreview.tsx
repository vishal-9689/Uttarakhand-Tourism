"use client";

import { motion } from "framer-motion";
import { Sparkles, MapPin, Wallet, Users, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function AIPlannerPreview() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-sky-950/40 dark:via-ink-950 dark:to-emerald-950/30" />
      <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Plan in Seconds"
            title="Let AI Draft Your Perfect Itinerary"
            description="Tell us your dates, budget and interests — our planner builds a day-by-day route across hotels, temples and travel time, ready for you to edit."
          />
          <ul className="mt-6 space-y-3 text-sm text-ink-600 dark:text-ink-300">
            {[
              "Balances travel time with altitude acclimatisation",
              "Matches hotels to your budget and comfort level",
              "Editable, shareable, and exportable to PDF",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/ai-planner" icon={<Sparkles className="h-4 w-4" />}>
              Try the AI Planner
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass rounded-4xl p-6"
        >
          <div className="flex items-center gap-2 border-b border-ink-800/10 pb-4 dark:border-white/10">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-emerald-500">
              <Sparkles className="h-4 w-4 text-white" />
            </span>
            <div>
              <p className="font-heading text-sm font-bold text-ink-800 dark:text-ink-50">
                Yatra AI Planner
              </p>
              <p className="text-xs text-ink-500 dark:text-ink-400">Drafting your itinerary…</p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-emerald-600 px-4 py-2.5 text-sm text-white">
              5 days, ₹40k budget, 2 travellers, interested in temples &amp; nature
            </div>
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white/80 px-4 py-3 text-sm text-ink-700 dark:bg-white/10 dark:text-ink-200">
              Here's a 5-day Haridwar → Rishikesh → Chopta route with 3★ mountain
              stays — Day 1 covers Ganga Aarti at Har Ki Pauri.
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl bg-white/70 p-3 dark:bg-white/5">
              <MapPin className="mx-auto h-4 w-4 text-sky-600 dark:text-sky-400" />
              <p className="mt-1 text-[11px] font-semibold text-ink-600 dark:text-ink-300">5 Stops</p>
            </div>
            <div className="rounded-2xl bg-white/70 p-3 dark:bg-white/5">
              <Wallet className="mx-auto h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <p className="mt-1 text-[11px] font-semibold text-ink-600 dark:text-ink-300">₹38,400 Est.</p>
            </div>
            <div className="rounded-2xl bg-white/70 p-3 dark:bg-white/5">
              <Users className="mx-auto h-4 w-4 text-saffron-600 dark:text-saffron-400" />
              <p className="mt-1 text-[11px] font-semibold text-ink-600 dark:text-ink-300">2 Travellers</p>
            </div>
          </div>

          <Button href="/ai-planner" variant="secondary" className="mt-4 w-full !text-sm" icon={<ArrowRight className="h-4 w-4" />}>
            See full itinerary
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
