"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { motion } from "framer-motion";
import { User, Mail, Lock, Phone, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setLoading(false);
        return;
      }

      const signInResult = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      setLoading(false);

      if (signInResult?.error) {
        router.push("/login");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card w-full max-w-md p-8"
      >
        <h1 className="font-heading text-2xl font-bold text-ink-800 dark:text-ink-50">
          Create Your Account
        </h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">
          Book trips and track your Yatra history in one place.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
              <User className="h-3.5 w-3.5 text-saffron-500" /> Full Name
            </span>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
              <Mail className="h-3.5 w-3.5 text-saffron-500" /> Email
            </span>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
              <Phone className="h-3.5 w-3.5 text-saffron-500" /> Phone (optional)
            </span>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
              <Lock className="h-3.5 w-3.5 text-saffron-500" /> Password
            </span>
            <input
              required
              type="password"
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            />
          </label>

          {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

          <Button type="submit" className="w-full" icon={<UserPlus className="h-4 w-4" />}>
            {loading ? "Creating account…" : "Create Account"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-500 dark:text-ink-400">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-emerald-700 hover:text-saffron-600 dark:text-emerald-300">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
