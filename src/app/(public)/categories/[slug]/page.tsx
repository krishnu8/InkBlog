import { notFound } from "next/navigation";
import { getCategoryBySlug, getBlogsByCategory } from "@/lib/db/categories";
import { BlogCard } from "@/components/ui/custom/BlogCard";
import { SlideUp } from "@/components/motion/SlideUp";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";

export const revalidate = 3600;

export default async function CategoryArchivePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const category = await getCategoryBySlug(resolvedParams.slug);

  if (!category) {
    notFound();
  }

  const blogs = await getBlogsByCategory(category.id);

  return (
    <div className="max-w-container-max mx-auto px-4 md:px-8 py-12 md:py-20">
      
      <header className="max-w-3xl mx-auto text-center mb-16">
        <SlideUp>
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-surface-container border border-outline-variant/30 font-label-md text-on-surface-variant mb-6 uppercase tracking-widest text-xs">
            Topic Focus
          </div>
          <h1 className="font-headline-xl text-5xl md:text-7xl font-black text-on-surface mb-6 tracking-tight capitalize">
            {category.name}
          </h1>
          <p className="font-body-lg text-xl text-on-surface-variant max-w-2xl mx-auto">
            {category.description || `Explore all articles related to ${category.name}.`}
          </p>
        </SlideUp>
      </header>

      {blogs.length > 0 ? (
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg max-w-7xl mx-auto">
          {blogs.map((blog) => (
            <StaggerItem key={blog.id}>
              <BlogCard 
                blog={{
                  id: blog.id,
                  slug: blog.slug,
                  title: blog.title,
                  excerpt: blog.excerpt || "",
                  hero_image: blog.hero_image || "",
                  category: {
                    name: category.name,
                    slug: category.slug,
                  },
                  read_time: blog.read_time || 5,
                  published_at: blog.published_at || new Date().toISOString(),
                }} 
              />
            </StaggerItem>
          ))}
        </StaggerChildren>
      ) : (
        <div className="text-center py-20 text-on-surface-variant font-body-lg bg-surface-container-low rounded-3xl border border-outline-variant/20 max-w-3xl mx-auto">
          No articles published in this topic yet. Check back later!
        </div>
      )}
      
    </div>
  );
}
