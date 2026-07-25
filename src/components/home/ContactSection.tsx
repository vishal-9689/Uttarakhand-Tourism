"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, subject: "Homepage Enquiry" }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="container py-20">
      <div className="glass-lg overflow-hidden rounded-4xl bg-gradient-to-br from-sky-700 via-emerald-700 to-emerald-800 p-8 sm:p-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Get in Touch"
              title="Start Planning Your Yatra Today"
              description="Share your travel dates and our team will send a custom quote within a few hours."
              className="[&_h2]:text-white [&_p]:text-white/80"
            />
            <div className="mt-8 space-y-4 text-white/90">
              <p className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-saffron-300" /> +91 98765 43210
              </p>
              <p className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-saffron-300" /> hello@devbhoomitravels.in
              </p>
              <p className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-saffron-300" /> Rajpur Road, Dehradun, Uttarakhand
              </p>
            </div>
            <Button href="/contact" variant="secondary" className="mt-6 !border-white/30 !bg-white/10 !text-white hover:!bg-white/20" icon={<MessageCircle className="h-4 w-4" />}>
              Chat on WhatsApp
            </Button>
          </div>

          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center gap-3 rounded-3xl bg-white/95 p-8 text-center dark:bg-ink-900/95"
            >
              <CheckCircle2 className="h-9 w-9 text-emerald-600 dark:text-emerald-400" />
              <p className="font-heading font-bold text-ink-800 dark:text-ink-50">Enquiry Sent!</p>
              <p className="text-sm text-ink-500 dark:text-ink-300">We'll be in touch within a few hours.</p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white/95 p-6 dark:bg-ink-900/95"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl border border-ink-800/10 bg-white px-4 py-3 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-ink-800 dark:text-ink-50"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-xl border border-ink-800/10 bg-white px-4 py-3 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-ink-800 dark:text-ink-50"
                />
              </div>
              <input
                required
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-4 w-full rounded-xl border border-ink-800/10 bg-white px-4 py-3 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-ink-800 dark:text-ink-50"
              />
              <textarea
                required
                rows={3}
                placeholder="Tell us about your trip..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-4 w-full resize-none rounded-xl border border-ink-800/10 bg-white px-4 py-3 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-ink-800 dark:text-ink-50"
              />
              {status === "error" && (
                <p className="mt-2 text-sm text-red-200">Something went wrong — please try again.</p>
              )}
              <Button type="submit" className="mt-4 w-full">
                {status === "loading" ? "Sending…" : "Send Enquiry"}
              </Button>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}
