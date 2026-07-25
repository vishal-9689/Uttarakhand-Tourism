import { faqs } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

export function FAQSection() {
  return (
    <section className="bg-ink-50/60 py-20 dark:bg-white/[0.02]">
      <div className="container max-w-3xl">
        <SectionHeading
          eyebrow="Good to Know"
          title="Frequently Asked Questions"
          align="center"
          className="mx-auto"
        />
        <div className="mt-10">
          <FAQAccordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
