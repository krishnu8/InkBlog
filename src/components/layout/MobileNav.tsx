"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, User, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", icon: Home, href: "/", exact: true },
  { label: "Explore", icon: Compass, href: "/categories" },
  { label: "Search", icon: Search, href: "/search" },
  { label: "Admin", icon: User, href: "/admin" },
];

export function MobileNav() {
  const pathname = usePathname();

  // Don't show mobile nav in admin area
  if (!pathname || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 md:hidden bg-surface/80 backdrop-blur-xl border-t border-outline-variant/30 pb-safe shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center h-16 px-4">
        {NAV_ITEMS.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200",
                isActive ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              <Icon className={cn("w-6 h-6", isActive && "fill-primary/20")} />
              <span className="text-[10px] font-label-sm font-semibold">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
