import { cn } from "@/lib/utils";
import Link from "next/link";

interface CategoryBadgeProps {
  name: string;
  slug: string;
  className?: string;
  variant?: "default" | "outline" | "solid";
}

export function CategoryBadge({ name, slug, className, variant = "default" }: CategoryBadgeProps) {
  const baseStyles = "inline-flex items-center justify-center px-3 py-1 rounded-full font-label-sm uppercase tracking-wider transition-colors";
  
  const variants = {
    default: "bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary",
    outline: "border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary",
    solid: "bg-surface-container-high text-on-surface hover:bg-surface-variant"
  };

  return (
    <Link 
      href={`/categories/${slug}`}
      className={cn(baseStyles, variants[variant], className)}
    >
      {name}
    </Link>
  );
}
