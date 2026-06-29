import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { CategoryBadge } from "./CategoryBadge";
import { GlassCard } from "./GlassCard";
import { format } from "date-fns";

export interface BlogCardProps {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  hero_image: string;
  category: { name: string; slug: string };
  read_time: number;
  published_at: string;
}

export function BlogCard({ blog }: { blog: BlogCardProps }) {
  return (
    <Link href={`/blog/${blog.slug}`} className="group h-full block">
      <GlassCard className="h-full flex flex-col p-4" glowColor="primary">
        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-4">
          <Image 
            src={blog.hero_image || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop"} 
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <div className="flex items-center gap-3 mb-3">
          <CategoryBadge name={blog.category.name} slug={blog.category.slug} variant="outline" className="scale-90 origin-left" />
          <div className="text-on-surface-variant font-label-sm flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {blog.read_time} min read
          </div>
        </div>

        <h3 className="font-headline-lg text-[22px] leading-tight text-on-surface mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {blog.title}
        </h3>
        
        <p className="font-body-md text-on-surface-variant line-clamp-3 mb-4 text-sm flex-grow">
          {blog.excerpt}
        </p>

        <div className="mt-auto pt-4 border-t border-outline-variant/20 flex items-center justify-between">
          <span className="font-label-sm text-on-surface-variant">
            {format(new Date(blog.published_at), 'MMMM d, yyyy')}
          </span>
          <span className="text-primary font-label-md flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Read <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </span>
        </div>
      </GlassCard>
    </Link>
  );
}
