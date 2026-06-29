import { GlassCard } from "@/components/ui/custom/GlassCard";

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="font-headline-xl text-3xl text-on-surface mb-2">Analytics</h1>
        <p className="font-body-md text-on-surface-variant">Deep dive into your audience and performance.</p>
      </header>

      <GlassCard className="p-6 min-h-[500px] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto mb-4 border border-outline-variant/30">
            <span className="material-symbols-outlined text-primary text-2xl">bar_chart</span>
          </div>
          <h3 className="font-headline-lg text-xl text-on-surface mb-2">Detailed Analytics Coming Soon</h3>
          <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">
            We are integrating with your Supabase backend to bring you comprehensive traffic and engagement metrics.
          </p>
        </div>
      </GlassCard>
    </div>
  );
}
