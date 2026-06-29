import { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface AIGradientBorderProps {
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
  label?: string;
}

export function AIGradientBorder({ 
  children, 
  className, 
  showIcon = true,
  label = "AI Summary"
}: AIGradientBorderProps) {
  return (
    <div className={cn("ai-gradient-border p-md shadow-sm backdrop-blur-sm bg-surface-container-lowest/80", className)}>
      {showIcon && (
        <div className="flex items-center space-x-xs mb-xs">
          <Sparkles className="w-5 h-5 ai-gradient-text" />
          <span className="font-label-md ai-gradient-text font-bold">{label}</span>
        </div>
      )}
      <div className="font-body-md text-on-surface-variant">
        {children}
      </div>
    </div>
  );
}
