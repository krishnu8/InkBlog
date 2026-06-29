import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FadeInProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  delay?: number;
  duration?: number;
}

export function FadeIn({ children, delay = 0, duration = 0.5, className, style, ...props }: FadeInProps) {
  return (
    <div
      className={cn("animate-in fade-in fill-mode-forwards opacity-0", className)}
      style={{ 
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        ...style 
      }}
      {...props}
    >
      {children}
    </div>
  );
}
