"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { X, Sparkles, Phone, LayoutDashboard, LogOut, LogIn } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/Button";

interface Link_ {
  label: string;
  href: string;
}

export function MobileMenu({ links, onClose }: { links: Link_[]; onClose: () => void }) {
  const { data: session, status } = useSession();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-white dark:bg-ink-950 lg:hidden"
    >
      <div className="flex items-center justify-between px-5 py-5">
        <span className="font-heading text-lg font-bold text-ink-800 dark:text-ink-50">
          Menu
        </span>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-800/10 dark:border-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <motion.nav
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.05 } } }}
        className="flex flex-col gap-1 px-5"
      >
        {links.map((link) => (
          <motion.div
            key={link.href}
            variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
          >
            <Link
              href={link.href}
              onClick={onClose}
              className="block border-b border-ink-800/10 py-4 font-heading text-xl font-semibold text-ink-800 dark:border-white/10 dark:text-ink-50"
            >
              {link.label}
            </Link>
          </motion.div>
        ))}
      </motion.nav>

      <div className="mt-8 flex flex-col gap-3 px-5">
        <Button href="/ai-planner" icon={<Sparkles className="h-4 w-4" />}>
          Plan with AI
        </Button>
        <Button href="/contact" variant="secondary" icon={<Phone className="h-4 w-4" />}>
          Talk to an Expert
        </Button>

        {status === "authenticated" ? (
          <>
            <Button href="/dashboard" variant="secondary" icon={<LayoutDashboard className="h-4 w-4" />}>
              My Bookings
            </Button>
            <button
              onClick={() => {
                onClose();
                signOut({ callbackUrl: "/" });
              }}
              className="flex items-center justify-center gap-2 rounded-full border border-red-200 px-6 py-3 font-heading font-semibold text-red-600 dark:border-red-900/40 dark:text-red-400"
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </>
        ) : (
          <Button href="/login" variant="secondary" icon={<LogIn className="h-4 w-4" />}>
            Sign In
          </Button>
        )}
      </div>
    </motion.div>
  );
}
