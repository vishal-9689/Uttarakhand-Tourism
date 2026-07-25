"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, MapPin, Wallet, Users, Hotel, Heart,
  Download, Share2, Pencil, Loader2, Hotel as HotelIcon,
  UtensilsCrossed, Route as RouteIcon,
} from "lucide-react";
import { sampleItinerary } from "@/lib/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";

const interests = ["Temples", "Nature", "Adventure", "Wildlife", "Food", "Photography"];

export default function AIPlannerPage() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["Temples", "Nature"]);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(true);

  const toggleInterest = (i: string) =>
    setSelectedInterests((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 1400);
  };

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ label: "AI Planner" }]} />

      <div className="mt-6 max-w-2xl">
        <span className="section-eyebrow">
          <span className="h-px w-6 bg-saffron-500" /> Personalised in Seconds
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-ink-800 dark:text-ink-50">
          AI Trip Planner
        </h1>
        <p className="mt-3 text-ink-500 dark:text-ink-300">
          Tell us about your trip and we'll draft a day-by-day itinerary you can edit and share.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[400px_1fr]">
        {/* Left: form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleGenerate();
          }}
          className="glass-card h-fit space-y-5 p-6"
        >
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-ink-500 dark:text-ink-300">
              Source City
            </span>
            <input
              required
              placeholder="e.g. Delhi"
              className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-500 dark:text-ink-300">
                Start Date
              </span>
              <input type="date" className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-3 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-500 dark:text-ink-300">
                End Date
              </span>
              <input type="date" className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-3 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50" />
            </label>
          </div>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
              <Wallet className="h-3.5 w-3.5 text-saffron-500" /> Budget (₹ per person)
            </span>
            <input
              type="range"
              min={5000}
              max={80000}
              defaultValue={40000}
              className="w-full accent-saffron-500"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
              <Users className="h-3.5 w-3.5 text-saffron-500" /> Travelers
            </span>
            <input
              type="number"
              min={1}
              defaultValue={2}
              className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
              <Hotel className="h-3.5 w-3.5 text-saffron-500" /> Hotel Category
            </span>
            <select className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50">
              <option>3 Star — Comfort</option>
              <option>4 Star — Premium</option>
              <option>5 Star — Luxury</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
              <MapPin className="h-3.5 w-3.5 text-saffron-500" /> Destinations
            </span>
            <input
              placeholder="e.g. Haridwar, Rishikesh, Chopta"
              defaultValue="Haridwar, Rishikesh, Guptkashi, Kedarnath"
              className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            />
          </label>

          <div>
            <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
              <Heart className="h-3.5 w-3.5 text-saffron-500" /> Interests
            </span>
            <div className="flex flex-wrap gap-2">
              {interests.map((i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => toggleInterest(i)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    selectedInterests.includes(i)
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-ink-800/10 text-ink-600 dark:border-white/10 dark:text-ink-300"
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" className="w-full" icon={<Sparkles className="h-4 w-4" />}>
            {generating ? "Generating…" : "Generate Itinerary"}
          </Button>
        </form>

        {/* Right: AI generated itinerary */}
        <div>
          <AnimatePresence mode="wait">
            {generating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card flex h-96 flex-col items-center justify-center gap-3 text-center"
              >
                <Loader2 className="h-8 w-8 animate-spin text-saffron-500" />
                <p className="font-heading font-semibold text-ink-700 dark:text-ink-200">
                  Mapping your Himalayan route…
                </p>
                <p className="text-sm text-ink-500 dark:text-ink-400">
                  Balancing travel time, altitude and your budget.
                </p>
              </motion.div>
            ) : (
              generated && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="glass-card p-6"
                >
                  <div className="flex flex-col justify-between gap-3 border-b border-ink-800/10 pb-4 dark:border-white/10 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="font-heading text-xl font-bold text-ink-800 dark:text-ink-50">
                        Your 4-Day Himalayan Route
                      </h2>
                      <p className="text-sm text-ink-500 dark:text-ink-400">
                        Haridwar → Rishikesh → Guptkashi → Kedarnath
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" className="!px-3 !py-2 !text-xs" icon={<Pencil className="h-3.5 w-3.5" />}>
                        Edit Plan
                      </Button>
                      <Button variant="secondary" className="!px-3 !py-2 !text-xs" icon={<Share2 className="h-3.5 w-3.5" />}>
                        Share
                      </Button>
                      <Button className="!px-3 !py-2 !text-xs" icon={<Download className="h-3.5 w-3.5" />}>
                        PDF
                      </Button>
                    </div>
                  </div>

                  <div className="mt-6 space-y-6">
                    {sampleItinerary.map((day, i) => (
                      <motion.div
                        key={day.day}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        className="relative flex gap-4 pl-2"
                      >
                        <div className="flex flex-col items-center">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 via-emerald-500 to-saffron-500 font-heading text-sm font-bold text-white">
                            {day.day}
                          </span>
                          {i < sampleItinerary.length - 1 && (
                            <span className="mt-1 h-full w-px flex-1 bg-ink-800/10 dark:bg-white/10" />
                          )}
                        </div>
                        <div className="flex-1 rounded-2xl bg-white/70 p-4 dark:bg-white/5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-heading font-bold text-ink-800 dark:text-ink-50">
                              Day {day.day}: {day.title}
                            </h3>
                            <span className="flex items-center gap-1 text-xs text-ink-500 dark:text-ink-400">
                              <MapPin className="h-3.5 w-3.5" /> {day.location}
                            </span>
                          </div>
                          <ul className="mt-3 space-y-1.5 text-sm text-ink-600 dark:text-ink-300">
                            {day.activities.map((a) => (
                              <li key={a} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-saffron-500" />
                                {a}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-500 dark:text-ink-400">
                            <span className="flex items-center gap-1">
                              <HotelIcon className="h-3.5 w-3.5" /> {day.hotel}
                            </span>
                            <span className="flex items-center gap-1">
                              <UtensilsCrossed className="h-3.5 w-3.5" /> {day.meals}
                            </span>
                            <span className="flex items-center gap-1">
                              <RouteIcon className="h-3.5 w-3.5" /> {day.distance}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
