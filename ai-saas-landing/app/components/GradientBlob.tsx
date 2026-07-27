"use client";

import { cn } from "@/lib/utils";

interface GradientBlobProps {
  className?: string;
  color?: "purple" | "blue";
}

export default function GradientBlob({ className, color = "purple" }: GradientBlobProps) {
  const colorClass = color === "purple" ? "bg-accent-purple/20" : "bg-accent-blue/20";
  return (
    <div
      className={cn(
        "absolute rounded-full blur-[120px] animate-blob pointer-events-none",
        colorClass,
        className
      )}
      aria-hidden="true"
    />
  );
}
