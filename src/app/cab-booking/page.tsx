"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { vehicles } from "@/lib/data";
import { VehicleCard } from "@/components/ui/VehicleCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MapPin, CalendarDays, Users, Car, CheckCircle2, LogIn } from "lucide-react";

export default function CabBookingPage() {
  const { status } = useSession();
  const router = useRouter();

  const [selected, setSelected] = useState(vehicles[1].slug);
  const [form, setForm] = useState({
    pickupLocation: "",
    dropLocation: "",
    startDate: "",
    endDate: "",
    travelers: 2,
    contactName: "",
    contactPhone: "",
    contactEmail: "",
  });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const selectedVehicle = vehicles.find((v) => v.slug === selected)!;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (status !== "authenticated") {
      router.push("/login?callbackUrl=/cab-booking");
      return;
    }

    setSubmitStatus("loading");
    setError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "cab",
          vehicleSlug: selectedVehicle.slug,
          vehicleName: selectedVehicle.name,
          ...form,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not create your booking.");
        setSubmitStatus("error");
        return;
      }

      setSubmitStatus("success");
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitStatus("error");
    }
  }

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ label: "Cab Booking" }]} />

      <div className="mt-6 max-w-2xl">
        <span className="section-eyebrow">
          <span className="h-px w-6 bg-saffron-500" /> Verified Mountain Drivers
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-ink-800 dark:text-ink-50">
          Cab Booking Across Uttarakhand
        </h1>
        <p className="mt-3 text-ink-500 dark:text-ink-300">
          Choose a vehicle, then send us your pickup details — we confirm within the hour.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <SectionHeading eyebrow="Fleet" title="Select Your Vehicle" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {vehicles.map((v, i) => (
              <VehicleCard
                key={v.slug}
                vehicle={v}
                index={i}
                selected={selected === v.slug}
                onSelect={() => setSelected(v.slug)}
              />
            ))}
          </div>
        </div>

        {submitStatus === "success" ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card sticky top-24 flex h-fit flex-col items-center gap-3 p-8 text-center"
          >
            <CheckCircle2 className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-heading text-lg font-bold text-ink-800 dark:text-ink-50">
              Booking Requested!
            </h3>
            <p className="text-sm text-ink-500 dark:text-ink-300">
              We've received your {selectedVehicle.name} booking request. Track its status from your dashboard.
            </p>
            <Button href="/dashboard" className="mt-2 w-full">View My Bookings</Button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-card sticky top-24 h-fit space-y-4 p-6">
            <h3 className="font-heading text-lg font-bold text-ink-800 dark:text-ink-50">
              Booking Details
            </h3>

            {status !== "authenticated" && (
              <p className="flex items-center gap-2 rounded-xl bg-saffron-50 px-3 py-2 text-xs font-medium text-saffron-700 dark:bg-saffron-900/30 dark:text-saffron-300">
                <LogIn className="h-3.5 w-3.5" /> You'll be asked to sign in before this booking is created.
              </p>
            )}

            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
                <MapPin className="h-3.5 w-3.5 text-saffron-500" /> Pickup Location
              </span>
              <input
                required
                placeholder="e.g. Dehradun Railway Station"
                value={form.pickupLocation}
                onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
                className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
                <MapPin className="h-3.5 w-3.5 text-saffron-500" /> Drop Location
              </span>
              <input
                required
                placeholder="e.g. Kedarnath Base, Sonprayag"
                value={form.dropLocation}
                onChange={(e) => setForm({ ...form, dropLocation: e.target.value })}
                className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
                  <CalendarDays className="h-3.5 w-3.5 text-saffron-500" /> Date
                </span>
                <input
                  required
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-3 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
                  <CalendarDays className="h-3.5 w-3.5 text-saffron-500" /> Return
                </span>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-3 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
                <Users className="h-3.5 w-3.5 text-saffron-500" /> Travelers
              </span>
              <input
                type="number"
                min={1}
                value={form.travelers}
                onChange={(e) => setForm({ ...form, travelers: Number(e.target.value) })}
                className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
                <Car className="h-3.5 w-3.5 text-saffron-500" /> Vehicle Type
              </span>
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
              >
                {vehicles.map((v) => (
                  <option key={v.slug} value={v.slug}>{v.name}</option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-1 gap-3 border-t border-ink-800/10 pt-4 dark:border-white/10">
              <input
                required
                placeholder="Your full name"
                value={form.contactName}
                onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
              />
              <input
                required
                type="tel"
                placeholder="Phone number"
                value={form.contactPhone}
                onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
              />
            </div>

            {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

            <Button type="submit" className="w-full">
              {submitStatus === "loading" ? "Submitting…" : "Request Booking"}
            </Button>
            <p className="text-center text-xs text-ink-400">
              No payment required now — our team confirms availability first.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
