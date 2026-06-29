import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "primary" | "secondary" | "tertiary" | "none";
}

export function GlassCard({ children, className, glowColor = "none" }: GlassCardProps) {
  const glowMap = {
    primary: "group-hover:bg-primary/5",
    secondary: "group-hover:bg-secondary/5",
    tertiary: "group-hover:bg-tertiary-container/5",
    none: "",
  };

  return (
    <div className={cn("glass-panel relative group overflow-hidden transition-all duration-300", className)}>
      {glowColor !== "none" && (
        <div className={cn("absolute inset-0 transition-colors duration-500 pointer-events-none z-0", glowMap[glowColor])} />
      )}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
}
