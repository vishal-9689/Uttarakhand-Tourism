"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { destinations } from "@/lib/data";
import type { DestinationCategory } from "@/lib/types";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/utils";

const categories: (DestinationCategory | "All")[] = [
  "All", "Pilgrimage", "Adventure", "Nature", "Wildlife", "Family",
];

export default function DestinationsPage() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");

  const filtered = useMemo(
    () =>
      filter === "All"
        ? destinations
        : destinations.filter((d) => d.category.includes(filter as DestinationCategory)),
    [filter]
  );

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ label: "Destinations" }]} />

      <div className="mt-6 max-w-2xl">
        <span className="section-eyebrow">
          <span className="h-px w-6 bg-saffron-500" /> 15 Places to Discover
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-ink-800 dark:text-ink-50">
          Destinations Across Uttarakhand
        </h1>
        <p className="mt-3 text-ink-500 dark:text-ink-300">
          From Himalayan shrines to alpine lakes — filter by the kind of journey you're after.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-heading font-semibold transition-all",
              filter === c
                ? "border-saffron-500 bg-saffron-500 text-white shadow-glow-saffron"
                : "border-ink-800/10 bg-white/60 text-ink-600 hover:border-saffron-300 dark:border-white/10 dark:bg-white/5 dark:text-ink-300"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((d, i) => (
          <DestinationCard key={d.slug} destination={d} index={i} />
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-ink-500 dark:text-ink-400">
          No destinations match this filter yet.
        </p>
      )}
    </div>
  );
}
