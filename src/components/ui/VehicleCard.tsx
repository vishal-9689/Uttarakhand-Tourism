"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Users, Briefcase, Snowflake } from "lucide-react";
import type { Vehicle } from "@/lib/types";
import { Badge } from "./Badge";
import { Button } from "./Button";

export function VehicleCard({
  vehicle,
  selected,
  onSelect,
  index = 0,
}: {
  vehicle: Vehicle;
  selected?: boolean;
  onSelect?: () => void;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.07 }}
      className={`glass-card group overflow-hidden ring-2 transition-all ${
        selected ? "ring-saffron-500" : "ring-transparent"
      }`}
    >
      <div className="relative h-40 w-full overflow-hidden rounded-t-3xl bg-ink-100 dark:bg-ink-800">
        <Image
          src={vehicle.image}
          alt={vehicle.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {vehicle.tag && (
          <div className="absolute left-3 top-3">
            <Badge tone="saffron">{vehicle.tag}</Badge>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-heading text-base font-bold text-ink-800 dark:text-ink-50">
          {vehicle.name}
        </h3>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-500 dark:text-ink-400">
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" /> {vehicle.passengers} seats
          </span>
          <span className="flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5" /> {vehicle.luggage} bags
          </span>
          <span className="flex items-center gap-1">
            <Snowflake className="h-3.5 w-3.5" /> {vehicle.ac ? "AC" : "Non-AC"}
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-ink-800/10 pt-3 dark:border-white/10">
          <div>
            <span className="font-heading text-xl font-bold text-ink-800 dark:text-ink-50">
              ₹{vehicle.pricePerDay.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-ink-500 dark:text-ink-400"> /day</span>
          </div>
          <Button
            variant={selected ? "primary" : "secondary"}
            onClick={onSelect}
            className="!px-4 !py-2 !text-xs"
          >
            {selected ? "Selected" : "Select"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
