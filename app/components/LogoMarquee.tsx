"use client";

import { cn } from "@/lib/utils";

const logos = [
  "Acme Corp", "Globex", "Soylent", "Initech", "Umbrella", "Hooli",
  "Massive", "Vehement", "Alpha", "Beta", "Gamma", "Delta",
];

export default function LogoMarquee({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden relative", className)} aria-label="Trusted by companies">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      <div className="flex animate-marquee">
        {[...logos, ...logos].map((name, i) => (
          <div
            key={i}
            className="flex-shrink-0 mx-8 px-6 py-3 rounded-lg glass-card text-muted text-sm font-medium hover:text-white hover:border-white/20 transition-colors cursor-default"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
