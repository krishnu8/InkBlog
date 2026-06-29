"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Plus, 
  Edit3, 
  Library, 
  BarChart3, 
  FileText, 
  Archive, 
  HelpCircle, 
  Settings 
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Studio", icon: Edit3, href: "/admin", exact: true },
  { label: "Library", icon: Library, href: "/admin/media" },
  { label: "Insights", icon: BarChart3, href: "/admin/analytics" },
  { label: "Drafts", icon: FileText, href: "/admin/drafts" },
  { label: "Archive", icon: Archive, href: "/admin/archive" },
];

const BOTTOM_NAV_ITEMS = [
  { label: "Help", icon: HelpCircle, href: "/admin/help" },
  { label: "Settings", icon: Settings, href: "/admin/settings" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 h-screen w-64 z-40 p-4 space-y-6 bg-surface-container-lowest/80 backdrop-blur-2xl border-r border-outline-variant/30 shadow-lg pt-[88px] hidden lg:flex flex-col">
      <div className="px-4 mb-4">
        <h2 className="font-headline-xl text-[24px] text-on-surface">Creative Studio</h2>
        <p className="font-body-md text-on-surface-variant text-sm mt-1">AI-Native Editor</p>
      </div>

      <Link 
        href="/admin/blog/new"
        className="mx-2 bg-gradient-to-r from-secondary-container to-tertiary-container text-on-secondary-container font-label-md py-3 rounded-xl shadow-sm hover:shadow-md transition-all flex justify-center items-center gap-2"
      >
        <Plus className="w-5 h-5" /> New Story
      </Link>

      <div className="flex-1 flex flex-col gap-1 mt-4">
        {NAV_ITEMS.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-label-md transition-all duration-300 ${
                isActive 
                  ? "bg-primary-container text-on-primary-container font-bold translate-x-1" 
                  : "text-on-surface-variant hover:bg-surface-variant/50 hover:bg-surface-container-high"
              }`}
            >
              <Icon className="w-5 h-5" /> {item.label}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto flex flex-col gap-1 border-t border-outline-variant/20 pt-4">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const isActive = pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-xl font-label-md transition-all duration-300 ${
                isActive 
                  ? "bg-primary-container text-on-primary-container font-bold" 
                  : "text-on-surface-variant hover:bg-surface-variant/50"
              }`}
            >
              <Icon className="w-5 h-5" /> {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
