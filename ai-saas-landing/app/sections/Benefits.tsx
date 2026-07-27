"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionReveal from "@/app/components/SectionReveal";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

const benefitsList = [
  {
    title: "Automate the repetitive",
    description: "Free your team from manual tasks. Our AI handles data entry, formatting, and routine analysis so you can focus on what matters.",
    points: ["Smart task recognition", "Auto-scheduling", "Error reduction by 99%"],
    gradient: "from-accent-purple/20 to-accent-blue/10",
  },
  {
    title: "Insights that drive decisions",
    description: "Transform raw data into clear, actionable recommendations. Understand trends before they become obvious to everyone else.",
    points: ["Predictive analytics", "Custom dashboards", "Real-time alerts"],
    gradient: "from-accent-blue/20 to-accent-purple/10",
  },
  {
    title: "Built for teams that scale",
    description: "Whether you're a startup or an enterprise, our infrastructure grows with you. No configuration needed.",
    points: ["Unlimited workspaces", "Role-based access", "SSO integration"],
    gradient: "from-accent-purple/20 to-accent-blue/10",
  },
];

export default function Benefits() {
  const reduced = useReducedMotion();

  return (
    <section className="py-24 sm:py-32 relative" aria-label="Benefits">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Why teams choose <span className="gradient-text">Nexus</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Designed from the ground up to eliminate friction and amplify output.
          </p>
        </SectionReveal>

        <div className="space-y-24">
          {benefitsList.map((benefit, i) => (
            <div
              key={benefit.title}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <SectionReveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="space-y-6">
                  <h3 className="text-2xl sm:text-3xl font-bold">{benefit.title}</h3>
                  <p className="text-muted text-lg leading-relaxed">{benefit.description}</p>
                  <ul className="space-y-3">
                    {benefit.points.map((point) => (
                      <li key={point} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" aria-hidden="true" />
                        </div>
                        <span className="text-sm sm:text-base">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionReveal>

              <SectionReveal delay={0.2} className={i % 2 === 1 ? "lg:order-1" : ""}>
                <motion.div
                  whileHover={reduced ? {} : { scale: 1.02 }}
                  className={`relative aspect-[4/3] rounded-3xl bg-gradient-to-br ${benefit.gradient} border border-white/10 overflow-hidden`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-3/4 h-3/4 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-accent-purple/30 to-accent-blue/30 mb-4" />
                        <div className="h-2 w-24 mx-auto bg-white/10 rounded mb-2" />
                        <div className="h-2 w-16 mx-auto bg-white/5 rounded" />
                      </div>
                    </div>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-accent-purple/10 blur-xl" aria-hidden="true" />
                  <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full bg-accent-blue/10 blur-xl" aria-hidden="true" />
                </motion.div>
              </SectionReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
