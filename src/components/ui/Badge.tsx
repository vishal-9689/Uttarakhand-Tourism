import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const toneMap = {
  emerald: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  sky: "bg-sky-50 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  saffron: "bg-saffron-50 text-saffron-700 dark:bg-saffron-900/40 dark:text-saffron-300",
  neutral: "bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300",
};

export function Badge({
  children,
  tone = "emerald",
  className,
}: {
  children: ReactNode;
  tone?: keyof typeof toneMap;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold font-heading",
        toneMap[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
