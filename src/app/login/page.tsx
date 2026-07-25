"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, LogIn } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push(callbackUrl);
    router.refresh();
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
          Welcome Back
        </h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">
          Sign in to view and manage your bookings.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-500 dark:text-ink-300">
              <Mail className="h-3.5 w-3.5 text-saffron-500" /> Email
            </span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-ink-800/10 bg-white/70 px-4 py-2.5 text-sm text-ink-800 focus:border-saffron-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-ink-50"
            />
          </label>

          {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

          <Button type="submit" className="w-full" icon={<LogIn className="h-4 w-4" />}>
            {loading ? "Signing in…" : "Sign In"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-500 dark:text-ink-400">
          Don't have an account?{" "}
          <Link href="/register" className="font-semibold text-emerald-700 hover:text-saffron-600 dark:text-emerald-300">
            Create one
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
