"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@/lib/types";

export function TestimonialCard({ t, index = 0 }: { t: Testimonial; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="glass-card relative flex h-full flex-col p-6"
    >
      <Quote className="h-8 w-8 text-saffron-500/30" />
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
        {t.review}
      </p>
      <div className="mt-6 flex items-center gap-3 border-t border-ink-800/10 pt-4 dark:border-white/10">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
          <Image src={t.photo} alt={t.name} fill sizes="44px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-heading text-sm font-bold text-ink-800 dark:text-ink-50">
            {t.name}
          </p>
          <p className="truncate text-xs text-ink-500 dark:text-ink-400">{t.location}</p>
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-saffron-400 text-saffron-400" />
          ))}
        </div>
      </div>
      <p className="mt-2 text-[11px] font-medium uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
        {t.journey}
      </p>
    </motion.div>
  );
}
