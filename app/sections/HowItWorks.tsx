"use client";

import { motion } from "framer-motion";
import { Upload, Cpu, Sliders, Download } from "lucide-react";
import SectionReveal from "@/app/components/SectionReveal";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

const steps = [
  {
    icon: Upload,
    title: "Upload",
    description: "Import your data, documents, or connect your existing tools with one click.",
  },
  {
    icon: Cpu,
    title: "AI Processing",
    description: "Our engine analyzes, categorizes, and extracts insights automatically.",
  },
  {
    icon: Sliders,
    title: "Customize",
    description: "Fine-tune outputs, set rules, and configure workflows to match your needs.",
  },
  {
    icon: Download,
    title: "Export",
    description: "Download reports, sync to your stack, or share results with your team instantly.",
  },
];

export default function HowItWorks() {
  const reduced = useReducedMotion();

  return (
    <section className="py-24 sm:py-32 relative" aria-label="How it works">
      <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Simple as <span className="gradient-text">1-2-3-4</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Get up and running in minutes, not months. No complex setup required.
          </p>
        </SectionReveal>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-accent-purple/30 via-accent-blue/30 to-accent-purple/30" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={reduced ? {} : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-accent-purple/30 transition-colors h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center mb-6">
                    <step.icon className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                  <div className="text-xs font-medium text-accent-purple mb-2">Step {i + 1}</div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
