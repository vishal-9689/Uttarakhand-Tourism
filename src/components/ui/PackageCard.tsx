"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Users, Car, UtensilsCrossed, MapPinned } from "lucide-react";
import type { TourPackage } from "@/lib/types";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { PackageBookingModal } from "./PackageBookingModal";

export function PackageCard({ pkg, index = 0 }: { pkg: TourPackage; index?: number }) {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card group flex flex-col overflow-hidden md:flex-row"
    >
      <div className="relative h-56 w-full shrink-0 overflow-hidden md:h-auto md:w-72">
        <Image
          src={pkg.image}
          alt={pkg.name}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {pkg.tags.slice(0, 2).map((t) => (
            <Badge key={t} tone="saffron">{t}</Badge>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-heading text-lg font-bold text-ink-800 dark:text-ink-50">
              {pkg.name}
            </h3>
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
              <Star className="h-3 w-3 fill-current" />
              {pkg.rating} · {pkg.reviews}
            </span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500 dark:text-ink-300">
            <MapPinned className="h-3.5 w-3.5" />
            {pkg.destinations.join(" · ")}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-ink-500 dark:text-ink-400 sm:grid-cols-4">
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" /> {pkg.duration}
            </span>
            <span className="flex items-center gap-1.5">
              <Car className="h-3.5 w-3.5" /> {pkg.vehicle}
            </span>
            <span className="flex items-center gap-1.5">
              <UtensilsCrossed className="h-3.5 w-3.5" /> {pkg.meals}
            </span>
            <span className="flex items-center gap-1.5">
              {"★".repeat(pkg.hotelRating)} Hotel
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-ink-800/10 pt-4 dark:border-white/10">
          <div>
            {pkg.originalPrice && (
              <span className="mr-2 text-sm text-ink-400 line-through">
                ₹{pkg.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
            <span className="font-heading text-2xl font-bold text-ink-800 dark:text-ink-50">
              ₹{pkg.price.toLocaleString("en-IN")}
            </span>
            <span className="text-sm text-ink-500 dark:text-ink-400"> / person</span>
          </div>
          <Button onClick={() => setBookingOpen(true)} className="!px-5 !py-2.5 !text-sm">
            Book Now
          </Button>
        </div>
      </div>

      <PackageBookingModal pkg={pkg} open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </motion.div>
  );
}
