"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Star, ArrowUpRight, CalendarClock } from "lucide-react";
import type { Destination } from "@/lib/types";
import { Badge } from "./Badge";

export function DestinationCard({ destination, index = 0 }: { destination: Destination; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card group overflow-hidden"
    >
      <div className="relative h-56 w-full overflow-hidden rounded-t-3xl">
        <Image
          src={destination.image}
          alt={`${destination.name}, Uttarakhand`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/0 to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          {destination.category.slice(0, 2).map((c) => (
            <Badge key={c} tone={c === "Pilgrimage" ? "saffron" : c === "Wildlife" ? "sky" : "emerald"}>
              {c}
            </Badge>
          ))}
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-1 text-white">
          <Star className="h-3.5 w-3.5 fill-saffron-400 text-saffron-400" />
          <span className="text-sm font-semibold">{destination.rating}</span>
        </div>
        <div className="absolute bottom-4 right-4 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink-800">
          <MapPin className="h-3 w-3" />
          {destination.elevation}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-heading text-lg font-bold text-ink-800 dark:text-ink-50">
          {destination.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-ink-500 dark:text-ink-300">
          {destination.description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-ink-800/10 pt-4 dark:border-white/10">
          <span className="flex items-center gap-1.5 text-xs text-ink-500 dark:text-ink-400">
            <CalendarClock className="h-3.5 w-3.5" />
            {destination.bestTime}
          </span>
          <Link
            href={`/destinations/${destination.slug}`}
            className="flex items-center gap-1 text-sm font-heading font-semibold text-emerald-700 transition hover:text-saffron-600 dark:text-emerald-300"
          >
            Explore
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
