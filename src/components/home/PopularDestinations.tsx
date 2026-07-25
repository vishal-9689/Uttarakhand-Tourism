import { destinations } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function PopularDestinations() {
  const popular = destinations.slice(0, 6);
  return (
    <section className="bg-ink-50/60 py-20 dark:bg-white/[0.02]">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Where to Go"
            title="Popular Destinations"
            description="From glacial shrines to alpine meadows — the fifteen places every Uttarakhand journey should include."
          />
          <Button href="/destinations" variant="ghost" icon={<ArrowRight className="h-4 w-4" />}>
            View all destinations
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((d, i) => (
            <DestinationCard key={d.slug} destination={d} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
