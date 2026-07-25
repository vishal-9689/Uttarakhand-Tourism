"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Eye, Award, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";

const timeline = [
  { year: "2013", text: "Founded in Dehradun with two Sedans and a single Haridwar route." },
  { year: "2016", text: "Launched dedicated Char Dham Yatra packages with permit assistance." },
  { year: "2019", text: "Crossed 25,000 pilgrims guided; opened a Rishikesh adventure desk." },
  { year: "2023", text: "Introduced the AI Trip Planner for fully custom itineraries." },
  { year: "2026", text: "60,000+ travellers served across 15 Uttarakhand destinations." },
];

const stats = [
  { value: "60,000+", label: "Travellers Guided" },
  { value: "12+", label: "Years of Operation" },
  { value: "15", label: "Destinations Covered" },
  { value: "4.8/5", label: "Average Rating" },
];

const team = [
  { name: "Anil Rawat", role: "Founder & Yatra Director", photo: "team-anil" },
  { name: "Sunita Bisht", role: "Head of Operations", photo: "team-sunita" },
  { name: "Vikram Negi", role: "Lead Route Coordinator", photo: "team-vikram" },
  { name: "Divya Rana", role: "Customer Experience Lead", photo: "team-divya" },
];

const certifications = [
  "Ministry of Tourism, Govt. of India — Registered Operator",
  "Uttarakhand Tourism Development Board — Approved Partner",
  "IATA Affiliated Travel Agent",
  "ISO 9001:2015 Certified Service Provider",
];

export default function AboutPage() {
  return (
    <div>
      <div className="container py-10">
        <Breadcrumbs items={[{ label: "About Us" }]} />
      </div>

      <section className="container grid grid-cols-1 gap-10 pb-16 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="Guiding Pilgrims Through the Himalayas Since 2013"
            description="DevBhoomi Travels began with a single Sedan and a Haridwar–Rishikesh route. Today we coordinate the full Char Dham circuit, custom Himalayan itineraries, and AI-assisted trip planning — while keeping every journey rooted in the same principle we started with: treat every traveller like family."
          />
        </div>
        <div className="relative h-72 overflow-hidden rounded-4xl sm:h-80">
          <Image src="https://picsum.photos/seed/about-team-mountains/1000/800" alt="Our team in the Himalayas" fill className="object-cover" />
        </div>
      </section>

      <section className="bg-ink-50/60 py-16 dark:bg-white/[0.02]">
        <div className="container grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="glass-card p-6">
            <Target className="h-6 w-6 text-saffron-600 dark:text-saffron-400" />
            <h3 className="mt-3 font-heading text-lg font-bold text-ink-800 dark:text-ink-50">Our Mission</h3>
            <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">
              Make sacred and scenic Uttarakhand accessible and safe for every traveller,
              regardless of age or trekking experience, through transparent planning and local expertise.
            </p>
          </div>
          <div className="glass-card p-6">
            <Eye className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <h3 className="mt-3 font-heading text-lg font-bold text-ink-800 dark:text-ink-50">Our Vision</h3>
            <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">
              To become the most trusted digital-first travel partner for the Indian Himalayas,
              blending local knowledge with AI-driven personalisation.
            </p>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <SectionHeading eyebrow="Milestones" title="Our Journey" align="center" className="mx-auto" />
        <div className="mx-auto mt-12 max-w-2xl space-y-6">
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex gap-4"
            >
              <span className="w-16 shrink-0 font-heading text-lg font-bold text-saffron-600 dark:text-saffron-400">
                {t.year}
              </span>
              <p className="border-l border-ink-800/10 pl-4 text-sm text-ink-600 dark:border-white/10 dark:text-ink-300">
                {t.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-sky-700 via-emerald-700 to-emerald-800 py-16">
        <div className="container grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center text-white">
              <p className="font-heading text-3xl font-bold sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container py-16">
        <SectionHeading eyebrow="Meet the Team" title="The People Behind Your Journey" align="center" className="mx-auto" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card overflow-hidden text-center"
            >
              <div className="relative h-56 w-full">
                <Image src={`https://picsum.photos/seed/${m.photo}/400/450`} alt={m.name} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-heading font-bold text-ink-800 dark:text-ink-50">{m.name}</h3>
                <p className="text-xs text-ink-500 dark:text-ink-400">{m.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-ink-50/60 py-16 dark:bg-white/[0.02]">
        <div className="container">
          <SectionHeading eyebrow="Trust & Accreditation" title="Certifications" align="center" className="mx-auto" />
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
            {certifications.map((c) => (
              <div key={c} className="glass-card flex items-center gap-3 p-4">
                <Award className="h-5 w-5 shrink-0 text-saffron-600 dark:text-saffron-400" />
                <p className="text-sm font-medium text-ink-700 dark:text-ink-200">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
