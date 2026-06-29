import { GlassCard } from "@/components/ui/custom/GlassCard";
import { Button } from "@/components/ui/button";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl">
      <header>
        <h1 className="font-headline-xl text-3xl text-on-surface mb-2">Settings</h1>
        <p className="font-body-md text-on-surface-variant">Manage your workspace preferences.</p>
      </header>

      <div className="space-y-6">
        <GlassCard className="p-6">
          <h2 className="font-headline-lg text-xl text-on-surface mb-4">Profile</h2>
          <div className="space-y-4">
            <div className="flex gap-4 items-center">
              <div className="w-20 h-20 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-headline-xl text-2xl">
                A
              </div>
              <Button variant="outline" className="rounded-full">Change Avatar</Button>
            </div>
            
            <div className="space-y-2 pt-4">
              <label className="font-label-md text-on-surface">Display Name</label>
              <input 
                type="text" 
                defaultValue="Admin"
                className="w-full bg-surface border border-outline-variant/50 rounded-lg px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h2 className="font-headline-lg text-xl text-on-surface mb-4">Site Configuration</h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="font-label-md text-on-surface">Site Title</label>
              <input 
                type="text" 
                defaultValue="inkBlog"
                className="w-full bg-surface border border-outline-variant/50 rounded-lg px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="font-label-md text-on-surface">Site Description</label>
              <textarea 
                defaultValue="A premium AI-native publishing platform for the future internet."
                className="w-full h-24 bg-surface border border-outline-variant/50 rounded-lg px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none"
              />
            </div>
          </div>
        </GlassCard>

        <div className="flex justify-end">
          <Button className="bg-primary hover:bg-primary/90 text-on-primary rounded-full px-8">
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
