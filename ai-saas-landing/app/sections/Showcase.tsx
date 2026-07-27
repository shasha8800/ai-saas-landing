"use client";

import { motion } from "framer-motion";
import { MessageSquare, FileText, Image, TrendingUp, Clock, Upload } from "lucide-react";
import SectionReveal from "@/app/components/SectionReveal";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

export default function Showcase() {
  const reduced = useReducedMotion();

  return (
    <section id="showcase" className="py-24 sm:py-32 relative overflow-hidden" aria-label="Product showcase">
      <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            See the <span className="gradient-text">magic</span> in action
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            An intuitive workspace that brings together AI, analytics, and collaboration in one powerful platform.
          </p>
        </SectionReveal>

        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          animate={reduced ? {} : { y: [0, -8, 0] }}
          // @ts-ignore
          transition={{ y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
          className="relative"
        >
          <div className="glass-card rounded-2xl sm:rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
              </div>
              <div className="h-2 w-32 rounded-full bg-white/5" />
              <div className="w-8 h-8 rounded-full bg-white/5" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
              {/* Sidebar */}
              <div className="hidden lg:flex lg:col-span-3 flex-col gap-1 p-4 border-r border-white/5">
                {["Dashboard", "Projects", "Analytics", "AI Assistant", "Team", "Settings"].map((item, i) => (
                  <div
                    key={item}
                    className={`px-3 py-2 rounded-lg text-sm ${i === 0 ? "bg-white/10 text-white" : "text-muted hover:bg-white/5 hover:text-white"} transition-colors cursor-default`}
                  >
                    {item}
                  </div>
                ))}
              </div>

              {/* Main Content */}
              <div className="col-span-1 lg:col-span-6 p-4 sm:p-6 border-r border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-lg font-semibold">Workspace</div>
                    <div className="text-xs text-muted">Last updated 2m ago</div>
                  </div>
                  <div className="flex gap-2">
                    <div className="px-3 py-1.5 rounded-lg bg-white/5 text-xs">Export</div>
                    <div className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-accent-purple to-accent-blue text-xs">Share</div>
                  </div>
                </div>

                {/* Chart Area */}
                <div className="rounded-2xl bg-white/[0.02] border border-white/5 p-4 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-medium">Performance</div>
                    <TrendingUp className="w-4 h-4 text-green-400" aria-hidden="true" />
                  </div>
                  <div className="flex items-end gap-2 h-32">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-accent-purple/40 to-accent-blue/40"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-[10px] text-muted">
                    <span>Jan</span><span>Mar</span><span>Jun</span><span>Sep</span><span>Dec</span>
                  </div>
                </div>

                {/* Timeline */}
                <div className="space-y-3">
                  {["Dataset uploaded", "AI model trained", "Report generated", "Shared with team"].map((event, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent-purple" />
                      <div className="flex-1 h-2 bg-white/5 rounded" />
                      <Clock className="w-3 h-3 text-muted" aria-hidden="true" />
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Panel */}
              <div className="col-span-1 lg:col-span-3 p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="w-4 h-4 text-accent-purple" aria-hidden="true" />
                  <span className="text-sm font-medium">AI Assistant</span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="text-xs text-muted mb-1">Suggestion</div>
                    <div className="text-sm">Optimize the workflow by merging steps 3 and 4.</div>
                  </div>
                  <div className="p-3 rounded-xl bg-gradient-to-br from-accent-purple/10 to-accent-blue/10 border border-white/5">
                    <div className="text-xs text-accent-purple mb-1">Insight</div>
                    <div className="text-sm">Processing time reduced by 34% this week.</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-xs text-muted mb-2">Quick Actions</div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 rounded-lg bg-white/5 flex items-center gap-2 text-xs">
                      <FileText className="w-3 h-3" aria-hidden="true" /> Summarize
                    </div>
                    <div className="p-2 rounded-lg bg-white/5 flex items-center gap-2 text-xs">
                      <Image className="w-3 h-3" aria-hidden="true" /> Generate
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-2 text-muted">
                  <Upload className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs">Drop files here</span>
                </div>
              </div>
            </div>
          </div>

          {/* Glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-accent-purple/5 to-accent-blue/5 rounded-[2.5rem] blur-3xl -z-10" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
