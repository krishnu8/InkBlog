import { Skeleton } from "@/components/ui/skeleton";
import { GlassCard } from "./GlassCard";

export function SkeletonCard() {
  return (
    <GlassCard className="h-full flex flex-col p-4">
      <Skeleton className="aspect-[16/10] w-full rounded-2xl mb-4 bg-surface-container-high" />
      
      <div className="flex items-center gap-3 mb-3">
        <Skeleton className="h-6 w-24 rounded-full bg-surface-container-high" />
        <Skeleton className="h-4 w-16 rounded bg-surface-container-high" />
      </div>

      <Skeleton className="h-8 w-full rounded bg-surface-container-high mb-2" />
      <Skeleton className="h-8 w-3/4 rounded bg-surface-container-high mb-4" />
      
      <div className="space-y-2 mb-4 flex-grow">
        <Skeleton className="h-4 w-full rounded bg-surface-container-high" />
        <Skeleton className="h-4 w-full rounded bg-surface-container-high" />
        <Skeleton className="h-4 w-4/5 rounded bg-surface-container-high" />
      </div>

      <div className="mt-auto pt-4 border-t border-outline-variant/20 flex items-center justify-between">
        <Skeleton className="h-4 w-24 rounded bg-surface-container-high" />
        <Skeleton className="h-4 w-16 rounded bg-surface-container-high" />
      </div>
    </GlassCard>
  );
}
