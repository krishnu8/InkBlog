"use client";

import Link from "next/link";
import { Search, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdminTopbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-surface/70 backdrop-blur-xl border-b border-outline-variant/20 shadow-sm transition-transform duration-200">
      <div className="flex items-center gap-sm lg:w-64">
        <Link href="/admin" className="font-headline-lg text-headline-lg text-primary tracking-tight">
          inkBlog
        </Link>
      </div>

      <div className="hidden md:flex flex-1 max-w-md mx-8">
        <div className="relative w-full group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search studio..." 
            className="w-full bg-transparent border-b border-outline-variant/50 pb-2 pl-10 pr-4 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors font-body-md"
          />
        </div>
      </div>

      <div className="flex items-center gap-md">
        <button className="font-label-md text-on-surface-variant hover:text-primary transition-colors duration-300">
          Collaborate
        </button>
        <Button className="bg-primary-container text-on-primary-container rounded-full hover:shadow-md transition-all duration-300 hover:bg-primary-container/90">
          Publish
        </Button>
        <div className="flex gap-xs ml-4 border-l border-outline-variant/30 pl-4">
          <button className="text-on-surface-variant hover:text-primary transition-colors duration-300 scale-95 hover:scale-100 p-2">
            <Settings className="w-5 h-5" />
          </button>
          <button className="text-on-surface-variant hover:text-primary transition-colors duration-300 scale-95 hover:scale-100 p-2">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
