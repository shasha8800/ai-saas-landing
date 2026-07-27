"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionReveal from "@/app/components/SectionReveal";
import GradientBlob from "@/app/components/GradientBlob";

export default function CTA() {
  return (
    <section id="cta" className="py-24 sm:py-32 relative overflow-hidden" aria-label="Call to action">
      <GradientBlob className="w-[800px] h-[800px] -top-40 left-1/2 -translate-x-1/2" color="purple" />
      <GradientBlob className="w-[600px] h-[600px] bottom-0 right-0" color="blue" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <SectionReveal>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Ready to transform your{" "}
            <span className="gradient-text">workflow?</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10">
            Join thousands of teams already shipping faster with Nexus AI. Start free, no credit card required.
          </p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block"
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-accent-purple to-accent-blue text-white font-medium text-lg hover:shadow-[0_0_60px_rgba(139,92,246,0.4)] transition-shadow"
            >
              Start Building Free
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
          </motion.div>

          <p className="mt-4 text-sm text-muted">
            No credit card required. 14-day free trial on Pro plans.
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
