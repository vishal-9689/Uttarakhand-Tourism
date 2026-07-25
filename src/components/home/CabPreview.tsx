import { vehicles } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VehicleCard } from "@/components/ui/VehicleCard";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export function CabPreview() {
  const preview = vehicles.slice(0, 4);
  return (
    <section className="container py-20">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Travel in Comfort"
          title="Cab Booking Across Uttarakhand"
          description="Sedans to luxury coaches — every vehicle comes with a verified mountain driver and 24x7 support."
        />
        <Button href="/cab-booking" variant="ghost" icon={<ArrowRight className="h-4 w-4" />}>
          Book a cab
        </Button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {preview.map((v, i) => (
          <VehicleCard key={v.slug} vehicle={v} index={i} />
        ))}
      </div>
    </section>
  );
}
