"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionReveal from "@/app/components/SectionReveal";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

const reviews = [
  {
    name: "Sarah Chen",
    role: "CTO at Vertex",
    content: "Nexus AI reduced our data processing time by 80%. The AI insights are incredibly accurate and actionable.",
    rating: 5,
    initials: "SC",
    color: "from-accent-purple to-accent-blue",
  },
  {
    name: "Marcus Johnson",
    role: "Product Lead at Scale",
    content: "The automation capabilities are unmatched. We went from manual reporting to fully automated dashboards in a week.",
    rating: 5,
    initials: "MJ",
    color: "from-green-400 to-emerald-500",
  },
  {
    name: "Elena Rodriguez",
    role: "Founder at Pulse",
    content: "Best investment we made this year. The ROI was visible within the first month of deployment.",
    rating: 5,
    initials: "ER",
    color: "from-orange-400 to-red-500",
  },
  {
    name: "David Park",
    role: "Engineering Manager at Orbit",
    content: "Integration was seamless. The API is well-documented and the support team is incredibly responsive.",
    rating: 5,
    initials: "DP",
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "Aisha Patel",
    role: "Director at Nexus Labs",
    content: "We evaluated 12 tools before choosing Nexus. Nothing else came close in terms of speed and accuracy.",
    rating: 5,
    initials: "AP",
    color: "from-pink-400 to-rose-500",
  },
  {
    name: "James Wilson",
    role: "VP Engineering at Forge",
    content: "The custom AI models feature is a game changer. We trained models specific to our industry with zero ML expertise.",
    rating: 5,
    initials: "JW",
    color: "from-violet-400 to-purple-500",
  },
];

export default function Testimonials() {
  const reduced = useReducedMotion();

  return (
    <section id="testimonials" className="py-24 sm:py-32 relative" aria-label="Testimonials">
      <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Loved by <span className="gradient-text">builders</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            See what industry leaders are saying about their experience with Nexus AI.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={reduced ? {} : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduced ? {} : { y: -4 }}
              className="glass-card rounded-3xl p-6 border border-white/10 hover:border-accent-purple/20 transition-colors"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6 text-white/90">&ldquo;{review.content}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-xs font-bold`}>
                  {review.initials}
                </div>
                <div>
                  <div className="text-sm font-medium">{review.name}</div>
                  <div className="text-xs text-muted">{review.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
