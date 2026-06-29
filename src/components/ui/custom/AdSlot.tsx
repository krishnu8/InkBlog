"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface AdSlotProps {
  slotId?: string;
  format?: "auto" | "fluid" | "rectangle" | "vertical" | "horizontal";
  responsive?: boolean;
  className?: string;
}

export function AdSlot({ 
  slotId, 
  format = "auto", 
  responsive = true,
  className 
}: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    // Only attempt to push ads if in production and window.adsbygoogle is available
    if (process.env.NODE_ENV === "production" && slotId) {
      try {
        const adsbygoogle = (window as any).adsbygoogle || [];
        adsbygoogle.push({});
      } catch (e) {
        console.error("AdSense error:", e);
      }
    }
  }, [slotId]);

  // In development, render a placeholder
  if (process.env.NODE_ENV !== "production" || !slotId) {
    return (
      <div className={cn("bg-surface-container rounded-lg p-md text-center border border-outline-variant/20 flex flex-col items-center justify-center min-h-[250px]", className)}>
        <div className="font-label-sm text-on-surface-variant uppercase tracking-wider mb-2">
          Advertisement Placeholder
        </div>
        <div className="text-outline/50 font-body-md text-sm max-w-[200px]">
          AdSense will render here in production (Slot: {slotId || "Unconfigured"})
        </div>
      </div>
    );
  }

  return (
    <div className={cn("overflow-hidden flex justify-center", className)}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", width: "100%" }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
}
