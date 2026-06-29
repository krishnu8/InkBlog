"use client";

import { Link as LinkIcon, Bookmark, Twitter, Linkedin } from "lucide-react";
import { toast } from "sonner";

export function ShareButtons({ url, title }: { url: string, title: string }) {
  const handleCopyLink = () => {
    navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard");
  };

  const handleShareTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
  };

  const handleShareLinkedin = () => {
    window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`, '_blank');
  };

  return (
    <div className="sticky top-32 flex flex-col space-y-md bg-surface p-sm rounded-full shadow-sm border border-outline-variant/20">
      <button 
        onClick={handleShareTwitter}
        aria-label="Share on Twitter" 
        className="text-on-surface-variant hover:text-[#1DA1F2] transition-colors p-xs rounded-full hover:bg-surface-container"
      >
        <Twitter className="w-5 h-5" />
      </button>
      
      <button 
        onClick={handleShareLinkedin}
        aria-label="Share on LinkedIn" 
        className="text-on-surface-variant hover:text-[#0A66C2] transition-colors p-xs rounded-full hover:bg-surface-container"
      >
        <Linkedin className="w-5 h-5" />
      </button>
      
      <button 
        onClick={handleCopyLink}
        aria-label="Copy Link" 
        className="text-on-surface-variant hover:text-primary transition-colors p-xs rounded-full hover:bg-surface-container"
      >
        <LinkIcon className="w-5 h-5" />
      </button>
      
      <div className="h-[1px] w-full bg-outline-variant/30 my-xs" />
      
      <button 
        aria-label="Save Article" 
        className="text-on-surface-variant hover:text-primary transition-colors p-xs rounded-full hover:bg-surface-container"
      >
        <Bookmark className="w-5 h-5" />
      </button>
    </div>
  );
}
