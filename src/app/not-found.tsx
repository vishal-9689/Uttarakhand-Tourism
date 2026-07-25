import { Button } from "@/components/ui/Button";
import { Mountain } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <Mountain className="h-12 w-12 text-saffron-500" />
      <h1 className="mt-4 font-heading text-4xl font-bold text-ink-800 dark:text-ink-50">
        Off the Beaten Trail
      </h1>
      <p className="mt-3 max-w-md text-ink-500 dark:text-ink-300">
        This page wandered off somewhere near the mountains. Let's get you back on route.
      </p>
      <Button href="/" className="mt-6">Back to Home</Button>
    </div>
  );
}
