import { GlassCard } from "@/components/ui/custom/GlassCard";
import { FileText, Eye, TrendingUp, Users } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="font-headline-xl text-3xl text-on-surface mb-2">Welcome back.</h1>
          <p className="font-body-md text-on-surface-variant">Here&apos;s what&apos;s happening with your content today.</p>
        </div>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Views", value: "24.5K", icon: Eye, trend: "+12%" },
          { label: "Published Articles", value: "48", icon: FileText, trend: "+2" },
          { label: "Subscribers", value: "1,204", icon: Users, trend: "+45" },
          { label: "Avg. Read Time", value: "4m 12s", icon: TrendingUp, trend: "+15s" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={i} className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-label-md text-[#0A8043] bg-[#E6F4EA] px-2 py-1 rounded-full">
                  {stat.trend}
                </span>
              </div>
              <h3 className="font-headline-xl text-3xl text-on-surface mb-1">{stat.value}</h3>
              <p className="font-label-sm text-on-surface-variant uppercase tracking-wider">{stat.label}</p>
            </GlassCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard className="col-span-2 p-6 min-h-[400px]">
          <h2 className="font-headline-lg text-xl text-on-surface mb-4">Recent Activity</h2>
          <div className="flex items-center justify-center h-[300px] text-on-surface-variant font-body-md bg-surface-container-low rounded-xl border border-outline-variant/30 border-dashed">
            Activity chart will render here
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h2 className="font-headline-lg text-xl text-on-surface mb-4">Drafts</h2>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer border border-outline-variant/20">
              <h4 className="font-label-md text-on-surface mb-1">The Future of AI Architecture</h4>
              <p className="text-xs text-on-surface-variant">Last edited 2 hours ago</p>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer border border-outline-variant/20">
              <h4 className="font-label-md text-on-surface mb-1">Designing with Glassmorphism</h4>
              <p className="text-xs text-on-surface-variant">Last edited yesterday</p>
            </div>
            <button className="w-full py-3 text-sm font-label-md text-primary hover:bg-primary/5 rounded-xl transition-colors">
              View all drafts
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
