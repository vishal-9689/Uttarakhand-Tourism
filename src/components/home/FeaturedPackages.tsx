import { packages } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackageCard } from "@/components/ui/PackageCard";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function FeaturedPackages() {
  const featured = packages.slice(0, 3);
  return (
    <section className="container py-20">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Handpicked Journeys"
          title="Featured Char Dham Packages"
          description="Fully-escorted pilgrimage packages with permits, stays and transport arranged end to end."
        />
        <Button href="/packages" variant="ghost" icon={<ArrowRight className="h-4 w-4" />}>
          View all packages
        </Button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6">
        {featured.map((pkg, i) => (
          <PackageCard key={pkg.slug} pkg={pkg} index={i} />
        ))}
      </div>
    </section>
  );
}
