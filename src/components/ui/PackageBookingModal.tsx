"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { CalendarDays, Users, CheckCircle2, LogIn } from "lucide-react";
import type { TourPackage } from "@/lib/types";
import { Modal } from "./Modal";
import { Button } from "./Button";

export function PackageBookingModal({
  pkg,
  open,
  onClose,
}: {
  pkg: TourPackage;
  open: boolean;
  onClose: () => void;
}) {
  const { status } = useSession();
  const router = useRouter();

  const [form, setForm] = useState({
    startDate: "",
    travelers: 2,
    contactName: "",
    contactPhone: "",
    contactEmail: "",
  });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (status !== "authenticated") {
      router.push(`/login?callbackUrl=/packages`);
      return;
    }

    setSubmitStatus("loading");
    setError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: pkg.tags.includes("Pilgrimage") ? "chardham" : "package",
          packageSlug: pkg.slug,
          packageName: pkg.name,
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
    <Modal open={open} onClose={onClose} title={`Book: ${pkg.name}`}>
      {submitStatus === "success" ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <CheckCircle2 className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
          <p className="font-heading font-bold text-ink-800 dark:text-ink-50">Booking Requested!</p>
          <p className="text-sm text-ink-500 dark:text-ink-300">
            Track its status any time from your dashboard.
          </p>
          <Button href="/dashboard" className="mt-2 w-full">View My Bookings</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {status !== "authenticated" && (
            <p className="flex items-center gap-2 rounded-xl bg-saffron-50 px-3 py-2 text-xs font-medium text-saffron-700 dark:bg-saffron-900/30 dark:text-saffron-300">
              <LogIn className="h-3.5 w-3.5" /> You'll be asked to sign in before this booking is created.
            </p>
          )}

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
                <CalendarDays className="h-3.5 w-3.5 text-saffron-500" /> Start Date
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
                <Users className="h-3.5 w-3.5 text-saffron-500" /> Travelers
              </span>
              <input
                type="number"
                min={1}
                value={form.travelers}
                onChange={(e) => setForm({ ...form, travelers: Number(e.target.value) })}
                className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-3 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
              />
            </label>
          </div>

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

          {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

          <Button type="submit" className="w-full">
            {submitStatus === "loading" ? "Submitting…" : `Confirm Request — ₹${pkg.price.toLocaleString("en-IN")}/person`}
          </Button>
        </form>
      )}
    </Modal>
  );
}
