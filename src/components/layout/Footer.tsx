"use client";

import Link from "next/link";
import { Mountain, Facebook, Instagram, Youtube, Twitter, Mail, Phone, MapPin, Send } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Char Dham Yatra", href: "/chardham" },
  { label: "Destinations", href: "/destinations" },
  { label: "Tour Packages", href: "/packages" },
  { label: "AI Trip Planner", href: "/ai-planner" },
  { label: "About Us", href: "/about" },
];

const popularDestinations = ["Kedarnath", "Badrinath", "Rishikesh", "Nainital", "Auli", "Mussoorie"];
const popularPackages = [
  "Char Dham Yatra — Classic",
  "Do Dham — Kedar & Badri",
  "Rishikesh Adventure Weekend",
  "Valley of Flowers Trek",
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink-800/10 bg-ink-950 text-ink-200 dark:border-white/10">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-saffron-500/10 blur-3xl" />

      <div className="container relative py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 via-emerald-500 to-saffron-500">
                <Mountain className="h-4 w-4 text-white" strokeWidth={2.5} />
              </span>
              <span className="font-heading text-lg font-bold text-white">
                Dev<span className="text-gradient-yatra">Bhoomi</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-400">
              Your trusted partner for Char Dham Yatra, pilgrimage tours, cab services,
              hotels and AI-planned journeys across the Land of the Gods.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ink-300 transition hover:border-saffron-500 hover:text-saffron-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink-400 transition hover:text-saffron-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white">
              Popular Destinations
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {popularDestinations.map((d) => (
                <li key={d}>
                  <Link href="/destinations" className="text-ink-400 transition hover:text-saffron-400">
                    {d}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mt-6 font-heading text-sm font-bold uppercase tracking-wide text-white">
              Popular Packages
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {popularPackages.map((p) => (
                <li key={p}>
                  <Link href="/packages" className="text-ink-400 transition hover:text-saffron-400">
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white">
              Stay in the Loop
            </h4>
            <p className="mt-4 text-sm text-ink-400">
              Seasonal Char Dham dates, new routes and travel tips — no spam.
            </p>
            <form className="mt-4 flex items-center gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-ink-500 focus:border-saffron-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron-500 text-white transition hover:bg-saffron-600"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            <ul className="mt-6 space-y-2.5 text-sm text-ink-400">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400" /> +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-400" /> hello@devbhoomitravels.in
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400" /> Rajpur Road, Dehradun, UK
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ink-500 sm:flex-row">
          <p>© {new Date().getFullYear()} DevBhoomi Travels. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-saffron-400">Privacy Policy</Link>
            <Link href="#" className="hover:text-saffron-400">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
