"use client";

import { motion } from "framer-motion";
import { Zap, Shield, BarChart3, Workflow, Brain, Globe } from "lucide-react";
import SectionReveal from "@/app/components/SectionReveal";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

const featuresList = [
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description: "Leverage advanced machine learning models to extract actionable insights from your data in real-time.",
  },
  {
    icon: Workflow,
    title: "Smart Automation",
    description: "Build complex workflows with visual drag-and-drop tools that adapt and optimize over time.",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Monitor performance metrics with beautiful dashboards that update instantly as events occur.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption, SOC 2 compliance, and granular access controls keep your data safe.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized infrastructure ensures sub-100ms response times across the globe.",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Deploy to 35+ regions with automatic scaling that handles millions of requests seamlessly.",
  },
];

export default function Features() {
  const reduced = useReducedMotion();

  return (
    <section id="features" className="py-24 sm:py-32 relative" aria-label="Features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Everything you need to{" "}
            <span className="gradient-text">ship faster</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A complete toolkit designed for modern product teams who demand speed, reliability, and intelligence.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={reduced ? {} : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduced ? {} : { y: -4 }}
              className="group relative p-6 sm:p-8 rounded-3xl glass-card border border-white/10 hover:border-accent-purple/30 transition-colors"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent-purple/5 to-accent-blue/5 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-accent-purple" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
