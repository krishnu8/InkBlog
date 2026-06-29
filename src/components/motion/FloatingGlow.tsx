"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FloatingGlowProps {
  children: ReactNode;
  className?: string;
  color?: string;
}

export function FloatingGlow({ children, className, color = "bg-primary/20" }: FloatingGlowProps) {
  return (
    <div className={cn("relative group", className)}>
      <motion.div
        className={cn("absolute -inset-1 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500", color)}
        initial={false}
        animate={{ scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
