import { GlassCard } from "@/components/ui/custom/GlassCard";
import { Upload, Image as ImageIcon, Video, File } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminMediaLibraryPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="font-headline-xl text-3xl text-on-surface mb-2">Media Library</h1>
          <p className="font-body-md text-on-surface-variant">Manage your assets, images, and attachments.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-on-primary rounded-full flex items-center gap-2">
          <Upload className="w-4 h-4" /> Upload
        </Button>
      </header>

      <div className="flex gap-4 border-b border-outline-variant/30 pb-2">
        <button className="text-primary font-label-md border-b-2 border-primary pb-2 px-1">All Media</button>
        <button className="text-on-surface-variant hover:text-on-surface font-label-md pb-2 px-1 transition-colors">Images</button>
        <button className="text-on-surface-variant hover:text-on-surface font-label-md pb-2 px-1 transition-colors">Videos</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {/* Placeholders for media items */}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
          <GlassCard key={item} className="aspect-square flex flex-col p-2 group cursor-pointer hover:border-primary/50">
            <div className="flex-1 bg-surface-container-high rounded-xl mb-2 flex items-center justify-center overflow-hidden relative">
              <ImageIcon className="w-8 h-8 text-on-surface-variant opacity-50" />
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="px-1 pb-1">
              <p className="font-label-sm text-on-surface truncate">asset_{item}.jpg</p>
              <p className="text-[10px] text-on-surface-variant">2.4 MB</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
