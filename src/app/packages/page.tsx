"use client";

import { useMemo, useState } from "react";
import { packages } from "@/lib/data";
import { PackageCard } from "@/components/ui/PackageCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/utils";
import { SlidersHorizontal } from "lucide-react";

const tagOptions = ["Budget", "Family", "Couple", "Pilgrimage", "Adventure"] as const;
const durationOptions = ["All", "Up to 4 Days", "5–8 Days", "9+ Days"] as const;

export default function PackagesPage() {
  const [tags, setTags] = useState<string[]>([]);
  const [duration, setDuration] = useState<(typeof durationOptions)[number]>("All");
  const [budget, setBudget] = useState(60000);

  const toggleTag = (t: string) =>
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const filtered = useMemo(() => {
    return packages.filter((p) => {
      if (p.price > budget) return false;
      if (tags.length && !tags.some((t) => p.tags.includes(t as any))) return false;
      const days = parseInt(p.duration);
      if (duration === "Up to 4 Days" && days > 4) return false;
      if (duration === "5–8 Days" && (days < 5 || days > 8)) return false;
      if (duration === "9+ Days" && days < 9) return false;
      return true;
    });
  }, [tags, duration, budget]);

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ label: "Packages" }]} />
      <div className="mt-6 max-w-2xl">
        <span className="section-eyebrow">
          <span className="h-px w-6 bg-saffron-500" /> {packages.length} Curated Packages
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-ink-800 dark:text-ink-50">
          Tour Packages
        </h1>
        <p className="mt-3 text-ink-500 dark:text-ink-300">
          Pilgrimage, adventure and family journeys — filter to find your fit.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="glass-card sticky top-24 h-fit space-y-6 p-6">
          <div className="flex items-center gap-2 font-heading font-bold text-ink-800 dark:text-ink-50">
            <SlidersHorizontal className="h-4 w-4 text-saffron-500" /> Filters
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
              Max Budget: ₹{budget.toLocaleString("en-IN")}
            </p>
            <input
              type="range"
              min={5000}
              max={60000}
              step={1000}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-saffron-500"
            />
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
              Duration
            </p>
            <div className="flex flex-wrap gap-2">
              {durationOptions.map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                    duration === d
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-ink-800/10 text-ink-600 dark:border-white/10 dark:text-ink-300"
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-400">
              Trip Type
            </p>
            <div className="flex flex-col gap-2">
              {tagOptions.map((t) => (
                <label key={t} className="flex items-center gap-2 text-sm text-ink-600 dark:text-ink-300">
                  <input
                    type="checkbox"
                    checked={tags.includes(t)}
                    onChange={() => toggleTag(t)}
                    className="h-4 w-4 rounded accent-saffron-500"
                  />
                  {t}
                </label>
              ))}
            </div>
          </div>
        </aside>

        <div className="grid grid-cols-1 gap-6">
          {filtered.map((pkg, i) => (
            <PackageCard key={pkg.slug} pkg={pkg} index={i} />
          ))}
          {filtered.length === 0 && (
            <p className="py-16 text-center text-ink-500 dark:text-ink-400">
              No packages match these filters — try widening your budget.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
