"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  items: TocItem[];
  className?: string;
}

export function TableOfContents({ items, className }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "0% 0% -80% 0%" }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <div className={cn("sticky top-24", className)}>
      <h4 className="font-label-md text-on-surface uppercase tracking-wider mb-sm">
        In this article
      </h4>
      <nav className="flex flex-col space-y-2 font-body-md text-sm">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={cn(
              "transition-colors pl-2 border-l-2",
              item.level > 2 ? "ml-4" : "",
              activeId === item.id
                ? "text-primary font-medium border-primary"
                : "text-on-surface-variant hover:text-primary border-transparent hover:border-primary/50"
            )}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </div>
  );
}
