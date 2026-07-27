"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionReveal from "@/app/components/SectionReveal";

const faqs = [
  {
    question: "What is Nexus AI and who is it for?",
    answer: "Nexus AI is an intelligent automation platform designed for product teams, data analysts, and engineering leaders who want to automate workflows and extract insights without complex infrastructure.",
  },
  {
    question: "How does the AI processing work?",
    answer: "Our engine uses a combination of large language models and proprietary algorithms to analyze your data, identify patterns, and generate actionable recommendations. All processing happens in real-time.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We use AES-256 encryption at rest and TLS 1.3 in transit. We are SOC 2 Type II certified and GDPR compliant. Your data is never used to train models without explicit consent.",
  },
  {
    question: "Can I integrate with my existing tools?",
    answer: "Yes. Nexus AI offers native integrations with Slack, Notion, Salesforce, HubSpot, GitHub, and 50+ other tools. Our API also supports custom integrations.",
  },
  {
    question: "What happens when I exceed my AI credits?",
    answer: "You can purchase additional credits at any time, or upgrade to a higher tier. We never block access abruptly; you'll receive alerts at 80% and 95% usage.",
  },
  {
    question: "Do you offer a free trial for Pro?",
    answer: "Yes. Every Pro plan starts with a 14-day free trial. No credit card required. You can cancel anytime during the trial with no charges.",
  },
  {
    question: "Can I self-host Nexus AI?",
    answer: "Enterprise customers can opt for a dedicated instance or on-premise deployment. Contact our sales team for custom infrastructure requirements.",
  },
  {
    question: "What kind of support do you offer?",
    answer: "Starter plans include community support. Pro plans get priority email and chat support with 4-hour response times. Enterprise includes a dedicated success manager and 24/7 phone support.",
  },
  {
    question: "How do I cancel my subscription?",
    answer: "You can cancel anytime from your account settings. If you cancel, you'll retain access until the end of your billing period. We also offer refunds within 30 days if you're not satisfied.",
  },
  {
    question: "Do you offer discounts for non-profits or education?",
    answer: "Yes. We offer 50% off for verified non-profits and educational institutions. Contact our support team with your organization details to apply.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-32 relative" aria-label="FAQ">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Questions? <span className="gradient-text">Answered.</span>
          </h2>
          <p className="text-lg text-muted">
            Everything you need to know about Nexus AI.
          </p>
        </SectionReveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl border border-white/10 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="text-sm sm:text-base font-medium pr-4">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-muted flex-shrink-0" aria-hidden="true" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
