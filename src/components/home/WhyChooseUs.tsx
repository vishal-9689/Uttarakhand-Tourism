"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, HeadphonesIcon, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  {
    icon: ShieldCheck,
    title: "Govt.-Registered & Trusted",
    desc: "Licensed operator with 12+ years guiding pilgrims safely through Himalayan terrain.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Planning",
    desc: "Personalised itineraries generated in seconds, refined by our travel experts.",
  },
  {
    icon: HeadphonesIcon,
    title: "24×7 On-Route Support",
    desc: "A dedicated coordinator and helpline reachable throughout your journey.",
  },
  {
    icon: Wallet,
    title: "Transparent Pricing",
    desc: "No hidden charges — every quote breaks down stays, meals, permits and transport.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="container py-20">
      <SectionHeading
        eyebrow="Why Travel With Us"
        title="Built for the Himalayas, Trusted by Thousands"
        align="center"
        className="mx-auto"
      />
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass-card p-6 text-center"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-emerald-500 to-saffron-500">
              <f.icon className="h-5 w-5 text-white" />
            </span>
            <h3 className="mt-4 font-heading text-base font-bold text-ink-800 dark:text-ink-50">
              {f.title}
            </h3>
            <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
