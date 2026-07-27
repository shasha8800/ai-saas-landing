"use client";

import SectionReveal from "@/app/components/SectionReveal";
import LogoMarquee from "@/app/components/LogoMarquee";

export default function TrustedBy() {
  return (
    <section className="py-16 sm:py-20 relative overflow-hidden" aria-label="Trusted by">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <p className="text-center text-sm text-muted uppercase tracking-widest mb-10">
            Trusted by innovative teams worldwide
          </p>
        </SectionReveal>
        <LogoMarquee />
      </div>
    </section>
  );
}
