import { notFound } from "next/navigation";
import Image from "next/image";
import { Clock, Calendar } from "lucide-react";
import { format } from "date-fns";
import { getBlogBySlug } from "@/lib/db/blogs";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { Comments } from "@/components/blog/Comments";
import { TableOfContents } from "@/components/ui/custom/TableOfContents";
import { CategoryBadge } from "@/components/ui/custom/CategoryBadge";
import { ShareButtons } from "@/components/ui/custom/ShareButtons";
import { AdSlot } from "@/components/ui/custom/AdSlot";
import { AIGradientBorder } from "@/components/ui/custom/AIGradientBorder";
import { FadeIn } from "@/components/motion/FadeIn";
import { SlideUp } from "@/components/motion/SlideUp";

export const revalidate = 3600;

// Helper to extract basic TOC from markdown
function extractHeadings(content: string) {
  const headings: { id: string; text: string; level: number }[] = [];
  const lines = content.split('\n');
  
  lines.forEach(line => {
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/\[(.*?)\]\(.*?\)/g, '$1'); // Strip basic markdown links
      // Simple slugify matching rehype-slug
      const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      headings.push({ id, text, level });
    }
  });
  
  return headings;
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const blog = await getBlogBySlug(resolvedParams.slug);

  if (!blog) {
    notFound();
  }

  const tocItems = extractHeadings(blog.content || "");
  const currentUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/blog/${blog.slug}`;

  return (
    <div className="max-w-container-max mx-auto px-4 md:px-8 py-8 md:py-12">
      
      {/* Article Header */}
      <header className="max-w-3xl mx-auto text-center mb-12 pt-8">
        <FadeIn>
          <CategoryBadge 
            name={blog.categories?.name || "Uncategorized"} 
            slug={blog.categories?.slug || "uncategorized"} 
            variant="solid" 
            className="mb-6"
          />
        </FadeIn>
        
        <SlideUp yOffset={20}>
          <h1 className="font-headline-xl text-4xl md:text-6xl font-black text-on-surface mb-6 tracking-tight leading-tight">
            {blog.title}
          </h1>
        </SlideUp>

        <SlideUp yOffset={20} delay={0.1}>
          <p className="font-body-lg text-xl md:text-2xl text-on-surface-variant mb-8 max-w-2xl mx-auto content-serif">
            {blog.subtitle || blog.excerpt}
          </p>
        </SlideUp>
        
        <SlideUp yOffset={20} delay={0.2} className="flex flex-wrap items-center justify-center gap-6 text-on-surface-variant font-label-md">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden relative border border-outline-variant/30">
              {blog.author_image ? (
                <Image src={blog.author_image} alt={blog.author_name || "Author"} fill className="object-cover" />
              ) : (
                <div className="w-full h-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">
                  {(blog.author_name || "A")[0]}
                </div>
              )}
            </div>
            <span className="font-semibold text-on-surface">{blog.author_name || "inkBlog Editor"}</span>
          </div>
          
          <div className="flex items-center gap-4 border-l border-outline-variant/30 pl-6">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {format(new Date(blog.published_at || new Date()), "MMM d, yyyy")}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {blog.read_time || 5} min read
            </span>
          </div>
        </SlideUp>
      </header>

      {/* Hero Image */}
      {blog.hero_image && (
        <SlideUp yOffset={30} delay={0.3} className="max-w-5xl mx-auto mb-16 relative aspect-[21/9] rounded-3xl overflow-hidden shadow-lg border border-outline-variant/20">
          <Image 
            src={blog.hero_image} 
            alt={blog.title} 
            fill 
            className="object-cover" 
            priority
          />
        </SlideUp>
      )}

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 relative">
        
        {/* Left Sidebar (Share) */}
        <aside className="hidden lg:block w-16 shrink-0 relative">
          <ShareButtons url={currentUrl} title={blog.title} />
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          {blog.ai_summary && (
            <AIGradientBorder className="mb-10 rounded-2xl text-lg leading-relaxed">
              {blog.ai_summary}
            </AIGradientBorder>
          )}

          {/* Top Ad Slot */}
          <AdSlot slotId="top-content" format="horizontal" className="mb-10" />

          {/* Markdown Content */}
          <MarkdownRenderer content={blog.content || ""} />

          {/* Bottom Ad Slot */}
          <AdSlot slotId="bottom-content" format="rectangle" className="mt-12 mb-10" />

          {/* Comments Section */}
          <Comments blogId={blog.id} />
        </main>

        {/* Right Sidebar (TOC & Ads) */}
        <aside className="hidden xl:block w-64 shrink-0 space-y-10">
          <TableOfContents items={tocItems} />
          
          <div className="sticky top-64">
            <AdSlot slotId="sidebar" format="vertical" />
          </div>
        </aside>

      </div>
    </div>
  );
}
