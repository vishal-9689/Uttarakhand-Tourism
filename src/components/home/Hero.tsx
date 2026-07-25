"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Users2, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SearchWidget } from "./SearchWidget";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-28 pt-32 sm:pt-40">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://picsum.photos/seed/himalaya-hero-mountains/1920/1200"
          alt="Snow-capped Himalayan peaks over Uttarakhand"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/50 to-white dark:to-ink-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-sky-900/40 via-transparent to-emerald-900/30" />
      </div>

      {/* floating diya glow */}
      <motion.div
        aria-hidden
        className="absolute right-[8%] top-28 hidden h-16 w-16 rounded-full bg-saffron-400/60 blur-2xl sm:block"
        animate={{ opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      />
      <div aria-hidden className="absolute left-[6%] top-1/3 hidden animate-float sm:block">
        <div className="h-3 w-3 rounded-full bg-white/70 blur-[1px]" />
      </div>

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-heading font-semibold uppercase tracking-widest text-white backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-saffron-400" />
            Devbhoomi — Land of the Gods
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-heading text-4xl font-bold leading-[1.08] text-white sm:text-5xl md:text-6xl"
          >
            Explore the Divine Beauty of{" "}
            <span className="text-gradient-yatra bg-gradient-to-r from-sky-300 via-emerald-300 to-saffron-300 bg-clip-text text-transparent">
              Uttarakhand
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mx-auto mt-5 max-w-xl text-base text-white/85 sm:text-lg"
          >
            Book Char Dham Yatra, pilgrimage tours, cab services, hotels and customised
            travel packages — with one trusted travel partner.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button href="/packages" className="w-full sm:w-auto">Explore Packages</Button>
            <Button href="/ai-planner" variant="secondary" className="w-full sm:w-auto !bg-white/10 !text-white !border-white/25 hover:!bg-white/20" icon={<Sparkles className="h-4 w-4" />}>
              Plan with AI
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-white/80"
          >
            <span className="flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 fill-saffron-400 text-saffron-400" /> 4.8/5 from 12,400+ pilgrims
            </span>
            <span className="flex items-center gap-2 text-sm">
              <ShieldCheck className="h-4 w-4 text-emerald-400" /> Govt.-registered operator
            </span>
            <span className="flex items-center gap-2 text-sm">
              <Users2 className="h-4 w-4 text-sky-300" /> 60,000+ travellers guided
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto mt-14 max-w-4xl"
        >
          <SearchWidget />
        </motion.div>
      </div>
    </section>
  );
}
