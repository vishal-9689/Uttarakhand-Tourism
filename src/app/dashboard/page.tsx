"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { Car, MapPinned, CalendarDays, Users, X } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { CardSkeleton } from "@/components/ui/Skeleton";

interface BookingItem {
  _id: string;
  type: "package" | "chardham" | "cab";
  packageName?: string;
  vehicleName?: string;
  pickupLocation?: string;
  dropLocation?: string;
  startDate: string;
  endDate?: string;
  travelers: number;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  createdAt: string;
}

const statusTone: Record<BookingItem["status"], "saffron" | "emerald" | "neutral" | "sky"> = {
  pending: "saffron",
  confirmed: "emerald",
  cancelled: "neutral",
  completed: "sky",
};

export default function DashboardPage() {
  const { data: session } = useSession();
  const [bookings, setBookings] = useState<BookingItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/bookings")
      .then((res) => res.json())
      .then((data) => setBookings(Array.isArray(data) ? data : []))
      .catch(() => setError("Could not load your bookings."));
  }, []);

  async function cancelBooking(id: string) {
    const res = await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "cancelled" }),
    });
    if (res.ok) {
      setBookings((prev) =>
        prev ? prev.map((b) => (b._id === id ? { ...b, status: "cancelled" } : b)) : prev
      );
    }
  }

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ label: "Dashboard" }]} />
      <div className="mt-6">
        <span className="section-eyebrow">
          <span className="h-px w-6 bg-saffron-500" /> My Account
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-ink-800 dark:text-ink-50">
          {session?.user?.name ? `Welcome, ${session.user.name}` : "Your Bookings"}
        </h1>
        <p className="mt-3 text-ink-500 dark:text-ink-300">
          Track and manage every Char Dham package, tour and cab booking you've made.
        </p>
      </div>

      <div className="mt-10 space-y-4">
        {bookings === null && !error && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        )}

        {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

        {bookings?.length === 0 && (
          <div className="glass-card p-8 text-center text-ink-500 dark:text-ink-400">
            No bookings yet — explore our{" "}
            <a href="/packages" className="font-semibold text-emerald-700 dark:text-emerald-300">packages</a>{" "}
            or{" "}
            <a href="/cab-booking" className="font-semibold text-emerald-700 dark:text-emerald-300">book a cab</a>{" "}
            to get started.
          </div>
        )}

        {bookings?.map((b, i) => (
          <motion.div
            key={b._id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex items-center gap-2">
                {b.type === "cab" ? (
                  <Car className="h-4 w-4 text-saffron-600 dark:text-saffron-400" />
                ) : (
                  <MapPinned className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                )}
                <h3 className="font-heading font-bold text-ink-800 dark:text-ink-50">
                  {b.type === "cab"
                    ? `${b.vehicleName} — ${b.pickupLocation} to ${b.dropLocation}`
                    : b.packageName}
                </h3>
                <Badge tone={statusTone[b.status]}>{b.status}</Badge>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-500 dark:text-ink-400">
                <span className="flex items-center gap-1">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {new Date(b.startDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" /> {b.travelers} traveller{b.travelers > 1 ? "s" : ""}
                </span>
              </div>
            </div>

            {b.status !== "cancelled" && b.status !== "completed" && (
              <button
                onClick={() => cancelBooking(b._id)}
                className="flex items-center gap-1.5 self-start rounded-full border border-ink-800/10 px-4 py-2 text-xs font-heading font-semibold text-ink-600 transition hover:border-red-400 hover:text-red-600 dark:border-white/10 dark:text-ink-300"
              >
                <X className="h-3.5 w-3.5" /> Cancel
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
