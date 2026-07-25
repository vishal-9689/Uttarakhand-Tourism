"use client";

import { useState } from "react";
import { MapPin, CalendarDays, Users, Search } from "lucide-react";

const destinations = [
  "Kedarnath", "Badrinath", "Gangotri", "Yamunotri", "Haridwar",
  "Rishikesh", "Mussoorie", "Nainital", "Auli", "Chopta",
];

export function SearchWidget() {
  const [travelers, setTravelers] = useState(2);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="glass grid grid-cols-1 gap-3 rounded-3xl p-4 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_auto] lg:items-end lg:gap-2 lg:p-3"
    >
      <label className="block rounded-2xl bg-white/70 p-3 dark:bg-white/5">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
          <MapPin className="h-3.5 w-3.5 text-saffron-500" /> Destination
        </span>
        <select
          defaultValue="Kedarnath"
          className="mt-1 w-full bg-transparent font-heading text-sm font-semibold text-ink-800 focus:outline-none dark:text-ink-50 [&>option]:text-ink-800"
        >
          {destinations.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </label>

      <label className="block rounded-2xl bg-white/70 p-3 dark:bg-white/5">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
          <CalendarDays className="h-3.5 w-3.5 text-saffron-500" /> Start Date
        </span>
        <input
          type="date"
          className="mt-1 w-full bg-transparent font-heading text-sm font-semibold text-ink-800 focus:outline-none dark:text-ink-50"
        />
      </label>

      <label className="block rounded-2xl bg-white/70 p-3 dark:bg-white/5">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
          <CalendarDays className="h-3.5 w-3.5 text-saffron-500" /> End Date
        </span>
        <input
          type="date"
          className="mt-1 w-full bg-transparent font-heading text-sm font-semibold text-ink-800 focus:outline-none dark:text-ink-50"
        />
      </label>

      <label className="block rounded-2xl bg-white/70 p-3 dark:bg-white/5">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
          <Users className="h-3.5 w-3.5 text-saffron-500" /> Travelers
        </span>
        <div className="mt-1 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setTravelers((t) => Math.max(1, t - 1))}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-ink-100 font-bold text-ink-700 dark:bg-ink-800 dark:text-ink-200"
            aria-label="Decrease travelers"
          >
            −
          </button>
          <span className="font-heading text-sm font-semibold text-ink-800 dark:text-ink-50">
            {travelers}
          </span>
          <button
            type="button"
            onClick={() => setTravelers((t) => Math.min(20, t + 1))}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-ink-100 font-bold text-ink-700 dark:bg-ink-800 dark:text-ink-200"
            aria-label="Increase travelers"
          >
            +
          </button>
        </div>
      </label>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-2xl bg-saffron-500 px-6 py-4 font-heading font-semibold text-white shadow-glow-saffron transition hover:bg-saffron-600 sm:col-span-2 lg:col-span-1"
      >
        <Search className="h-4 w-4" />
        Search
      </button>
    </form>
  );
}
