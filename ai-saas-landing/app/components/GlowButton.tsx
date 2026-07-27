"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  href?: string;
  onClick?: () => void;
}

export default function GlowButton({
  children,
  variant = "primary",
  className,
  href,
  onClick,
}: GlowButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300";
  const variants = {
    primary:
      "bg-gradient-to-r from-accent-purple to-accent-blue text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:-translate-y-0.5",
    secondary:
      "glass-card text-white hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5",
  };

  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
