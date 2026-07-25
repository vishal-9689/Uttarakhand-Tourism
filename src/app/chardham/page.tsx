"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Sparkles, ShieldCheck } from "lucide-react";
import { packages, faqs, destinations } from "@/lib/data";
import { PackageCard } from "@/components/ui/PackageCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const route = [
  { name: "Haridwar", note: "Gateway & Ganga Aarti", slug: "haridwar" },
  { name: "Yamunotri", note: "Source of the Yamuna", slug: "yamunotri" },
  { name: "Gangotri", note: "Origin of the Ganga", slug: "gangotri" },
  { name: "Kedarnath", note: "Jyotirlinga shrine of Shiva", slug: "kedarnath" },
  { name: "Badrinath", note: "Abode of Lord Vishnu", slug: "badrinath" },
];

export default function CharDhamPage() {
  const charDhamPackages = packages.filter((p) => p.tags.includes("Pilgrimage"));

  return (
    <div>
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://picsum.photos/seed/chardham-hero-temple/1920/1000"
            alt="Char Dham temple in the Himalayas"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/55 to-white dark:to-ink-950" />
        </div>
        <div className="container">
          <Breadcrumbs items={[{ label: "Char Dham" }]} />
          <div className="mx-auto mt-8 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-heading font-semibold uppercase tracking-widest text-white backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-saffron-400" /> The Sacred Circuit
            </span>
            <h1 className="mt-5 font-heading text-4xl font-bold text-white sm:text-5xl">
              Char Dham Yatra
            </h1>
            <p className="mt-4 text-white/85">
              A once-in-a-lifetime pilgrimage across four sacred shrines nestled in the
              Garhwal Himalayas — Yamunotri, Gangotri, Kedarnath and Badrinath.
            </p>
            <div className="mt-7 flex justify-center gap-3">
              <Button href="#packages">View Packages</Button>
              <Button href="/contact" variant="secondary" className="!bg-white/10 !text-white !border-white/25">
                Talk to an Expert
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Overview"
              title="Four Shrines, One Sacred Circuit"
              description="Char Dham refers to the four holiest pilgrimage sites in Uttarakhand, traditionally visited in a fixed clockwise order: Yamunotri, Gangotri, Kedarnath and Badrinath. The yatra typically spans 10–12 days, opening with the shrines' doors each spring and closing before the Himalayan winter sets in."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                <ShieldCheck className="h-4 w-4" /> Biometric permits arranged
              </span>
              <span className="flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">
                <MapPin className="h-4 w-4" /> 720+ km circuit
              </span>
            </div>
          </div>
          <div className="relative h-72 overflow-hidden rounded-4xl sm:h-80">
            <Image
              src="https://picsum.photos/seed/chardham-overview-valley/1000/800"
              alt="Himalayan valley along the Char Dham route"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Route timeline / interactive journey map (UI only) */}
      <section className="bg-ink-50/60 py-20 dark:bg-white/[0.02]">
        <div className="container">
          <SectionHeading
            eyebrow="The Journey"
            title="Route Timeline"
            align="center"
            className="mx-auto"
          />

          <div className="relative mt-16">
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-sky-400 via-emerald-500 to-saffron-500 md:block" />
            <div className="space-y-10 md:space-y-0">
              {route.map((stop, i) => (
                <motion.div
                  key={stop.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={cnRow(i)}
                >
                  <div className={`glass-card p-5 md:w-[calc(50%-2.5rem)] ${i % 2 === 0 ? "md:text-right" : ""}`}>
                    <span className="section-eyebrow">Stop {i + 1}</span>
                    <h3 className="mt-1 font-heading text-lg font-bold text-ink-800 dark:text-ink-50">
                      {stop.name}
                    </h3>
                    <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">{stop.note}</p>
                  </div>
                  <span className="relative z-10 hidden h-4 w-4 shrink-0 rounded-full border-4 border-white bg-saffron-500 shadow-glow-saffron dark:border-ink-950 md:block" />
                  <div className="hidden md:block md:w-[calc(50%-2.5rem)]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className="container py-20">
        <SectionHeading
          eyebrow="Book Your Yatra"
          title="Char Dham Packages"
          description="Choose the comfort level that fits your group — every tier includes permits, stays and a dedicated coordinator."
        />
        <div className="mt-10 grid grid-cols-1 gap-6">
          {charDhamPackages.map((pkg, i) => (
            <PackageCard key={pkg.slug} pkg={pkg} index={i} />
          ))}
        </div>
      </section>

      <section className="bg-ink-50/60 py-20 dark:bg-white/[0.02]">
        <div className="container max-w-3xl">
          <SectionHeading eyebrow="Good to Know" title="Char Dham FAQs" align="center" className="mx-auto" />
          <div className="mt-10">
            <FAQAccordion items={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>

      <section className="container py-20">
        <div className="glass-lg overflow-hidden rounded-4xl bg-gradient-to-br from-saffron-500 via-saffron-600 to-emerald-700 p-10 text-center">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Ready to Begin Your Yatra?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-white/90">
            Slots for the upcoming season are filling quickly — reserve your permits early.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <Button href="/contact" variant="secondary" className="!border-white/40 !bg-white !text-emerald-800">
              Get a Custom Quote
            </Button>
            <Button href="/ai-planner" variant="secondary" className="!bg-white/10 !text-white !border-white/30">
              Plan with AI
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function cnRow(i: number) {
  return `flex flex-col gap-4 md:flex-row md:items-center md:gap-4 md:py-8 ${
    i % 2 === 0 ? "md:justify-start" : "md:flex-row-reverse md:justify-start"
  }`;
}
