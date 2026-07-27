"use client";

import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import SectionReveal from "@/app/components/SectionReveal";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for individuals and small experiments.",
    features: ["1 workspace", "100 AI credits/mo", "Basic analytics", "Community support", "API access"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For growing teams that need more power and flexibility.",
    features: ["10 workspaces", "10,000 AI credits/mo", "Advanced analytics", "Priority support", "Custom integrations", "Team collaboration"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Dedicated infrastructure and support for large organizations.",
    features: ["Unlimited workspaces", "Unlimited credits", "Dedicated instance", "SSO & SAML", "SLA guarantee", "Custom AI models", "Dedicated success manager"],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  const reduced = useReducedMotion();

  return (
    <section id="pricing" className="py-24 sm:py-32 relative" aria-label="Pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Pricing that <span className="gradient-text">scales</span> with you
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Start free, upgrade when you need to. No hidden fees, no surprises.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={reduced ? {} : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduced ? {} : { y: -6 }}
              className={`relative rounded-3xl p-6 sm:p-8 border transition-colors ${
                plan.popular
                  ? "bg-gradient-to-b from-accent-purple/10 to-accent-blue/5 border-accent-purple/30"
                  : "glass-card border-white/10 hover:border-white/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-accent-purple to-accent-blue text-xs font-medium flex items-center gap-1">
                  <Zap className="w-3 h-3" aria-hidden="true" />
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-muted">{plan.period}</span>}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-accent-purple mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm text-muted">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`block w-full text-center py-3 rounded-xl text-sm font-medium transition-all ${
                  plan.popular
                    ? "bg-gradient-to-r from-accent-purple to-accent-blue text-white hover:opacity-90"
                    : "glass-card text-white hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
