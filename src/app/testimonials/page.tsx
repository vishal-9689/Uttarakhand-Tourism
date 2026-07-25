import { testimonials } from "@/lib/data";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Star } from "lucide-react";

export default function TestimonialsPage() {
  const avg = (testimonials.reduce((s, t) => s + t.rating, 0) / testimonials.length).toFixed(1);

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ label: "Testimonials" }]} />
      <div className="mt-6 max-w-2xl">
        <span className="section-eyebrow">
          <span className="h-px w-6 bg-saffron-500" /> Traveller Stories
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold text-ink-800 dark:text-ink-50">
          Testimonials
        </h1>
        <p className="mt-3 flex items-center gap-2 text-ink-500 dark:text-ink-300">
          <Star className="h-4 w-4 fill-saffron-500 text-saffron-500" />
          {avg} average rating from {testimonials.length}+ verified journeys
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <TestimonialCard key={t.name} t={t} index={i} />
        ))}
      </div>
    </div>
  );
}
