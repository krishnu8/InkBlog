import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { CategoryBadge } from "./CategoryBadge";
import { format } from "date-fns";

export interface FeaturedCardProps {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  hero_image: string;
  category: { name: string; slug: string };
  read_time: number;
  published_at: string;
}

export function FeaturedCard({ blog }: { blog: FeaturedCardProps }) {
  return (
    <Link href={`/blog/${blog.slug}`} className="group block w-full rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative w-full aspect-[21/9] md:aspect-[2.5/1]">
        <Image 
          src={blog.hero_image || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop"} 
          alt={blog.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 flex flex-col items-start justify-end h-full">
          <CategoryBadge name={blog.category.name} slug={blog.category.slug} variant="default" className="mb-4 shadow-lg" />
          
          <h2 className="font-headline-xl text-[28px] md:text-[40px] leading-tight text-white mb-4 group-hover:text-primary-fixed-dim transition-colors max-w-3xl">
            {blog.title}
          </h2>
          
          <div className="flex items-center gap-4 text-white/80 font-label-md">
            <span>{format(new Date(blog.published_at), 'MMMM d, yyyy')}</span>
            <div className="w-1 h-1 rounded-full bg-white/50" />
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" /> {blog.read_time} min read
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
