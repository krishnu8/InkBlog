import { getAllCategories } from "@/lib/db/categories";
import { FadeIn } from "@/components/motion/FadeIn";
import { SlideUp } from "@/components/motion/SlideUp";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { GlassCard } from "@/components/ui/custom/GlassCard";
import Link from "next/link";
import { Folder } from "lucide-react";

export const revalidate = 3600;

export default async function CategoriesIndexPage() {
  const categories = await getAllCategories();

  return (
    <div className="max-w-container-max mx-auto px-4 md:px-8 py-12 md:py-20">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <SlideUp>
          <h1 className="font-headline-xl text-4xl md:text-6xl font-black text-on-surface mb-6 tracking-tight">
            Explore <span className="text-primary">Topics</span>
          </h1>
          <p className="font-body-lg text-xl text-on-surface-variant max-w-2xl mx-auto">
            Deep dives into specific engineering and design concepts.
          </p>
        </SlideUp>
      </div>

      <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {categories.map((category) => (
          <StaggerItem key={category.id}>
            <Link href={`/categories/${category.slug}`} className="block h-full group">
              <GlassCard glowColor="primary" className="h-full p-6 flex flex-col items-center text-center justify-center min-h-[200px]">
                <div className="w-16 h-16 rounded-2xl bg-surface-container-high text-on-surface-variant flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                  {/* Since icon might be a generic string or null, using a fallback Lucide icon */}
                  <Folder className="w-8 h-8 group-hover:text-primary transition-colors" />
                </div>
                <h2 className="font-headline-lg text-2xl text-on-surface group-hover:text-primary transition-colors mb-2">
                  {category.name}
                </h2>
                <p className="font-body-md text-on-surface-variant text-sm">
                  {category.blog_count || 0} articles
                </p>
              </GlassCard>
            </Link>
          </StaggerItem>
        ))}
      </StaggerChildren>

      {categories.length === 0 && (
        <FadeIn className="text-center py-20 text-on-surface-variant font-body-lg">
          No topics available yet.
        </FadeIn>
      )}
    </div>
  );
}
