import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-ink-500 dark:text-ink-400">
      <Link href="/" className="flex items-center gap-1 hover:text-saffron-600">
        <Home className="h-3.5 w-3.5" />
        Home
      </Link>
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 opacity-50" />
          {item.href ? (
            <Link href={item.href} className="hover:text-saffron-600">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-ink-800 dark:text-ink-100">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
