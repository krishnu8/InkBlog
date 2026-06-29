import { Suspense } from "react";
import { SearchBar } from "@/components/ui/custom/SearchBar";
import { BlogCard } from "@/components/ui/custom/BlogCard";

import { BlogWithCategory } from "@/lib/db/blogs";
import { SlideUp } from "@/components/motion/SlideUp";
import { StaggerChildren, StaggerItem } from "@/components/motion/StaggerChildren";

import { mockBlogs, mockCategories } from "@/lib/db/mockData";

async function performSearch(query: string): Promise<BlogWithCategory[]> {
  if (!query) return [];
  
  const lowercaseQuery = query.toLowerCase();
  
  const results = mockBlogs
    .filter(b => b.status === 'published' && 
                (b.title.toLowerCase().includes(lowercaseQuery) || 
                 (b.excerpt && b.excerpt.toLowerCase().includes(lowercaseQuery))))
    .sort((a, b) => new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime())
    .slice(0, 20);

  return results.map(blog => {
    const category = mockCategories.find(c => c.id === blog.category_id) || null;
    return {
      ...blog,
      categories: category
    };
  });
}

async function SearchResults({ query }: { query: string }) {
  if (!query) {
    return (
      <div className="text-center py-20 bg-surface-container-low rounded-3xl border border-outline-variant/20 max-w-4xl mx-auto">
        <p className="font-body-lg text-on-surface-variant">Enter a query above to start searching.</p>
      </div>
    );
  }

  const results = await performSearch(query);

  if (results.length === 0) {
    return (
      <div className="text-center py-20 bg-surface-container-low rounded-3xl border border-outline-variant/20 max-w-4xl mx-auto">
        <p className="font-headline-lg text-2xl text-on-surface mb-2">No results found for &quot;{query}&quot;</p>
        <p className="font-body-md text-on-surface-variant">Try adjusting your search terms.</p>
      </div>
    );
  }

  return (
    <div>
      <p className="font-label-md text-on-surface-variant mb-6 text-center">
        Found {results.length} result{results.length === 1 ? '' : 's'} for &quot;{query}&quot;
      </p>
      <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg max-w-7xl mx-auto">
        {results.map((blog) => (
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
    </div>
  );
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const resolvedParams = await searchParams;
  const query = resolvedParams.q || "";

  return (
    <div className="max-w-container-max mx-auto px-4 md:px-8 py-12 md:py-20 min-h-[70vh]">
      <header className="max-w-3xl mx-auto text-center mb-12">
        <SlideUp>
          <h1 className="font-headline-xl text-4xl md:text-5xl font-black text-on-surface mb-8 tracking-tight">
            Search inkBlog
          </h1>
          <form action="/search" method="GET" className="max-w-2xl mx-auto">
            <SearchBar 
              name="q" 
              defaultValue={query} 
              placeholder="Search by topic, title, or keyword..." 
              className="py-4 text-lg shadow-md"
            />
          </form>
        </SlideUp>
      </header>

      <Suspense fallback={
        <div className="text-center py-20 text-on-surface-variant font-body-lg animate-pulse">
          Searching knowledge base...
        </div>
      }>
        <SearchResults query={query} />
      </Suspense>
    </div>
  );
}
