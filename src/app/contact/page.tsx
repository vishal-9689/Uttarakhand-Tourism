"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Facebook, Instagram, Youtube, Twitter, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "Char Dham Yatra", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm({ name: "", email: "", phone: "", subject: "Char Dham Yatra", message: "" });
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <div className="mt-6 max-w-2xl">
        <span className="section-eyebrow">
          <span className="h-px w-6 bg-saffron-500" /> We're Here to Help
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-ink-800 dark:text-ink-50">
          Get in Touch
        </h1>
        <p className="mt-3 text-ink-500 dark:text-ink-300">
          Questions about routes, permits or pricing? Reach out — we typically reply within 2 hours.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr]">
        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card flex flex-col items-center justify-center gap-3 p-10 text-center"
          >
            <CheckCircle2 className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-heading text-xl font-bold text-ink-800 dark:text-ink-50">
              Message Sent!
            </h2>
            <p className="text-sm text-ink-500 dark:text-ink-300">
              Thanks for reaching out — our team will get back to you within 2 hours.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass-card space-y-4 p-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-xl border border-ink-800/10 bg-white/70 px-4 py-3 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
              />
              <input
                required
                type="tel"
                placeholder="Phone number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-xl border border-ink-800/10 bg-white/70 px-4 py-3 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
              />
            </div>
            <input
              required
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-3 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            />
            <select
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-3 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            >
              <option>Char Dham Yatra</option>
              <option>Custom Tour Package</option>
              <option>Cab Booking</option>
              <option>General Enquiry</option>
            </select>
            <textarea
              required
              rows={5}
              placeholder="Tell us about your trip..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full resize-none rounded-xl border border-ink-800/10 bg-white/70 px-4 py-3 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            />
            {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
            <Button type="submit" className="w-full">
              {status === "loading" ? "Sending…" : "Send Message"}
            </Button>
          </motion.form>
        )}

        <div className="space-y-6">
          <div className="glass-card grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-saffron-600 dark:text-saffron-400" />
              <div>
                <p className="font-heading text-sm font-bold text-ink-800 dark:text-ink-50">Call Us</p>
                <p className="text-sm text-ink-500 dark:text-ink-300">+91 98765 43210</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-saffron-600 dark:text-saffron-400" />
              <div>
                <p className="font-heading text-sm font-bold text-ink-800 dark:text-ink-50">Email Us</p>
                <p className="text-sm text-ink-500 dark:text-ink-300">hello@devbhoomitravels.in</p>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:col-span-2">
              <MapPin className="mt-0.5 h-5 w-5 text-saffron-600 dark:text-saffron-400" />
              <div>
                <p className="font-heading text-sm font-bold text-ink-800 dark:text-ink-50">Visit Our Office</p>
                <p className="text-sm text-ink-500 dark:text-ink-300">
                  4th Floor, Himalaya Plaza, Rajpur Road, Dehradun, Uttarakhand 248001
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/919876543210"
              className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-heading font-semibold text-white transition hover:bg-emerald-700 sm:col-span-2"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          {/* Google Map placeholder */}
          <div className="glass-card flex h-64 items-center justify-center overflow-hidden">
            <div className="text-center text-ink-400 dark:text-ink-500">
              <MapPin className="mx-auto h-8 w-8" />
              <p className="mt-2 text-sm">Map preview — Rajpur Road, Dehradun</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-800/10 text-ink-500 transition hover:border-saffron-500 hover:text-saffron-600 dark:border-white/10 dark:text-ink-400"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
