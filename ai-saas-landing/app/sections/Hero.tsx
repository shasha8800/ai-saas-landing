"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import GlowButton from "@/app/components/GlowButton";
import GradientBlob from "@/app/components/GradientBlob";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

export default function Hero() {
  const reduced = useReducedMotion();

  const container = reduced
    ? {}
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.15, delayChildren: 0.2 },
        },
      };

  const item = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      aria-label="Hero"
    >
      <GradientBlob className="w-[600px] h-[600px] -top-40 -left-40" color="purple" />
      <GradientBlob className="w-[500px] h-[500px] top-1/3 right-0" color="blue" />
      <GradientBlob className="w-[400px] h-[400px] bottom-0 left-1/3" color="purple" />

      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/20"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={
              reduced
                ? {}
                : {
                    y: [0, -30, 0],
                    opacity: [0.2, 0.6, 0.2],
                  }
            }
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-muted mb-8">
            <Sparkles className="w-4 h-4 text-accent-purple" aria-hidden="true" />
            <span>AI-Powered Workflow Automation</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            Build faster with{" "}
            <span className="gradient-text">intelligent</span>
            <br className="hidden sm:block" /> automation
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-2xl mx-auto text-lg sm:text-xl text-muted mb-10 leading-relaxed"
          >
            Nexus AI helps teams automate complex workflows, generate insights, and ship products
            10x faster with the power of artificial intelligence.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <GlowButton variant="primary" href="#cta">
              Start Building Free
            </GlowButton>
            <GlowButton variant="secondary" href="#showcase">
              View Demo
            </GlowButton>
          </motion.div>

          {/* Floating UI Mockup */}
          <motion.div
            variants={item}
            className="relative max-w-4xl mx-auto"
            animate={reduced ? {} : { y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-white/10 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <div className="w-3 h-3 rounded-full bg-green-400/80" />
                <div className="flex-1 h-2 rounded-full bg-white/5 ml-4" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="col-span-2 space-y-3">
                  <div className="h-32 rounded-xl bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/5 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold gradient-text mb-1">98.4%</div>
                      <div className="text-xs text-muted">Accuracy Rate</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-20 rounded-xl bg-white/[0.03] border border-white/5" />
                    <div className="h-20 rounded-xl bg-white/[0.03] border border-white/5" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-24 rounded-xl bg-gradient-to-br from-accent-purple/10 to-accent-blue/10 border border-white/5 p-3">
                    <div className="w-6 h-6 rounded-full bg-accent-purple/20 mb-2" />
                    <div className="h-2 w-3/4 bg-white/10 rounded" />
                    <div className="h-2 w-1/2 bg-white/5 rounded mt-1" />
                  </div>
                  <div className="h-24 rounded-xl bg-white/[0.03] border border-white/5 p-3">
                    <div className="h-2 w-full bg-white/10 rounded mb-2" />
                    <div className="h-2 w-2/3 bg-white/5 rounded" />
                  </div>
                </div>
              </div>
            </div>
            {/* Glow behind mockup */}
            <div className="absolute -inset-4 bg-gradient-to-r from-accent-purple/10 to-accent-blue/10 rounded-[2rem] blur-2xl -z-10" aria-hidden="true" />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={reduced ? {} : { y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-5 h-5 text-muted" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
