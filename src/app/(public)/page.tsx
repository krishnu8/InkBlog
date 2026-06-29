import { Suspense } from "react";
import { getFeaturedBlog, getPublishedBlogs } from "@/lib/db/blogs";
import { FeaturedCard } from "@/components/ui/custom/FeaturedCard";
import { BlogCard } from "@/components/ui/custom/BlogCard";
import { FadeIn } from "@/components/motion/FadeIn";
import { SlideUp } from "@/components/motion/SlideUp";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";
import { SkeletonCard } from "@/components/ui/custom/SkeletonCard";
import { Skeleton } from "@/components/ui/skeleton";
import { SearchBar } from "@/components/ui/custom/SearchBar";
import { PublicShell } from "@/components/layout/PublicShell";

export const revalidate = 3600; // Revalidate every hour

async function FeaturedSection() {
  const featuredBlog = await getFeaturedBlog();

  if (!featuredBlog) {
    return (
      <div className="w-full aspect-[21/9] md:aspect-[2.5/1] bg-surface-container rounded-2xl flex items-center justify-center border border-outline-variant/20">
        <div className="text-center">
          <h2 className="font-headline-lg text-on-surface-variant mb-2">Welcome to inkBlog</h2>
          <p className="font-body-md text-outline">No featured articles available yet.</p>
        </div>
      </div>
    );
  }

  const blogProps = {
    id: featuredBlog.id,
    slug: featuredBlog.slug,
    title: featuredBlog.title,
    excerpt: featuredBlog.excerpt || "",
    hero_image: featuredBlog.hero_image || "",
    category: {
      name: featuredBlog.categories?.name || "Uncategorized",
      slug: featuredBlog.categories?.slug || "uncategorized",
    },
    read_time: featuredBlog.read_time || 5,
    published_at: featuredBlog.published_at || new Date().toISOString(),
  };

  return <FeaturedCard blog={blogProps} />;
}

async function LatestArticlesSection() {
  const blogs = await getPublishedBlogs(6);

  if (!blogs || blogs.length === 0) {
    return (
      <div className="py-xl text-center">
        <p className="font-body-lg text-on-surface-variant">No articles published yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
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
                name: blog.categories?.name || "Uncategorized",
                slug: blog.categories?.slug || "uncategorized",
              },
              read_time: blog.read_time || 5,
              published_at: blog.published_at || new Date().toISOString(),
            }} 
          />
        </StaggerItem>
      ))}
    </StaggerChildren>
  );
}

export default function HomePage() {
  return (
    <div className="max-w-container-max mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col gap-xl">
      
      {/* Hero Header */}
      <section className="flex flex-col items-center text-center max-w-3xl mx-auto pt-8 pb-4">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/20 text-secondary border border-secondary-container/50 font-label-sm mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            Premium AI Publishing
          </div>
        </FadeIn>
        
        <SlideUp yOffset={30}>
          <h1 className="font-headline-xl text-5xl md:text-7xl font-black text-on-surface mb-6 tracking-tight">
            Design the <span className="ai-gradient-text">Future</span> of the Web
          </h1>
        </SlideUp>
        
        <SlideUp yOffset={30} delay={0.1}>
          <p className="font-body-lg text-xl text-on-surface-variant mb-10 max-w-2xl">
            Explore deep dives into modern architecture, AI-driven engineering, and premium interface design.
          </p>
        </SlideUp>
        
        <SlideUp yOffset={30} delay={0.2} className="w-full max-w-md">
          <SearchBar placeholder="Search articles, topics, or authors..." />
        </SlideUp>
      </section>

      {/* Featured Article */}
      <section>
        <SlideUp delay={0.3} yOffset={40}>
          <Suspense fallback={<Skeleton className="w-full aspect-[21/9] md:aspect-[2.5/1] rounded-2xl bg-surface-container-high" />}>
            <FeaturedSection />
          </Suspense>
        </SlideUp>
      </section>

      {/* Latest Articles */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <FadeIn>
            <h2 className="font-headline-lg text-3xl font-bold text-on-surface">Latest Articles</h2>
            <p className="font-body-md text-on-surface-variant mt-1">Fresh insights and engineering deep dives</p>
          </FadeIn>
        </div>
        
        <Suspense 
          fallback={
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
              {[1, 2, 3].map(i => <SkeletonCard key={i} />)}
            </div>
          }
        >
          <LatestArticlesSection />
        </Suspense>
      </section>

    </div>
  );
}
