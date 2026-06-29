import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SlideUpProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  duration?: number;
}

export function SlideUp({ 
  children, 
  delay = 0, 
  yOffset = 50, 
  duration = 0.6,
  className,
  style,
  ...props 
}: SlideUpProps) {
  return (
    <div
      className={cn("animate-in fade-in slide-in-from-bottom-8 fill-mode-forwards opacity-0", className)}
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
