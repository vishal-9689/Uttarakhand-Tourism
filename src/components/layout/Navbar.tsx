"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Mountain, Sparkles, UserCircle2, LogOut, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Char Dham", href: "/chardham" },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "Cab Booking", href: "/cab-booking" },
  { label: "AI Planner", href: "/ai-planner" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4"
        )}
      >
        <div className="container">
          <div
            className={cn(
              "flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-500",
              scrolled
                ? "border-ink-800/10 bg-white/80 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/80"
                : "border-transparent bg-white/40 backdrop-blur-md dark:bg-ink-900/30"
            )}
          >
            <Link href="/" className="flex shrink-0 items-center gap-2">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 via-emerald-500 to-saffron-500">
                <Mountain className="h-[1.125rem] w-[1.125rem] text-white" strokeWidth={2.5} />
              </span>
              <span className="font-heading text-lg font-bold leading-none text-ink-800 dark:text-ink-50">
                Dev<span className="text-gradient-yatra">Bhoomi</span>
                <span className="block text-[10px] font-medium tracking-wide text-ink-500 dark:text-ink-400">
                  Uttarakhand Tourism
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                      active
                        ? "text-emerald-700 dark:text-emerald-300"
                        : "text-ink-600 hover:text-emerald-700 dark:text-ink-300 dark:hover:text-emerald-300"
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-emerald-500/10"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden shrink-0 items-center gap-2 lg:flex">
              <ThemeToggle />
              <Button href="/ai-planner" variant="primary" className="!px-4 !py-2 !text-sm" icon={<Sparkles className="h-3.5 w-3.5" />}>
                Plan with AI
              </Button>

              {status === "authenticated" ? (
                <div className="relative">
                  <button
                    onClick={() => setAccountOpen((v) => !v)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-800/10 bg-white/70 text-ink-700 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-ink-100"
                    aria-label="Account menu"
                  >
                    <UserCircle2 className="h-5 w-5" />
                  </button>
                  <AnimatePresence>
                    {accountOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="glass absolute right-0 top-12 w-48 rounded-2xl p-2"
                      >
                        <p className="truncate px-3 py-2 text-xs text-ink-500 dark:text-ink-400">
                          {session.user?.email}
                        </p>
                        <Link
                          href="/dashboard"
                          onClick={() => setAccountOpen(false)}
                          className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-white/10"
                        >
                          <LayoutDashboard className="h-4 w-4" /> My Bookings
                        </Link>
                        <button
                          onClick={() => {
                            setAccountOpen(false);
                            signOut({ callbackUrl: "/" });
                          }}
                          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                        >
                          <LogOut className="h-4 w-4" /> Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Button href="/login" variant="secondary" className="!px-4 !py-2 !text-sm">
                  Sign In
                </Button>
              )}
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle />
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-800/10 bg-white/70 dark:border-white/10 dark:bg-white/5"
              >
                <Menu className="h-[1.125rem] w-[1.125rem] text-ink-800 dark:text-ink-100" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && <MobileMenu links={navLinks} onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
