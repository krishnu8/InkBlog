"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/custom/GlassCard";
import { Button } from "@/components/ui/button";
import { Sparkles, Youtube, Type, Save, Globe } from "lucide-react";
import { actionGenerateFromTopic, actionGenerateFromYoutube } from "@/app/actions/ai";
import { GeneratedBlog } from "@/lib/ai/gemini";
import { Textarea } from "@/components/ui/textarea";

export default function NewBlogPage() {
  const [mode, setMode] = useState<"manual" | "ai_topic" | "ai_youtube">("ai_topic");
  const [inputValue, setInputValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [blogData, setBlogData] = useState<GeneratedBlog>({
    title: "",
    subtitle: "",
    excerpt: "",
    content: "",
    ai_summary: "",
    seo_title: "",
    meta_description: "",
    suggested_tags: []
  });

  const handleGenerate = async () => {
    if (!inputValue.trim()) return;
    setIsGenerating(true);
    setError(null);

    let result;
    if (mode === "ai_topic") {
      result = await actionGenerateFromTopic(inputValue);
    } else {
      result = await actionGenerateFromYoutube(inputValue);
    }

    if (result.success && result.data) {
      setBlogData(result.data);
    } else {
      setError(result.error || "Generation failed");
    }
    setIsGenerating(false);
  };

  const handleSave = async (status: "draft" | "published") => {
    // This will be wired up to Supabase in the next step
    alert(`Saving as ${status} (Not yet wired to DB)`);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-center bg-surface-container-lowest/80 p-4 rounded-2xl border border-outline-variant/30 sticky top-[88px] z-30 backdrop-blur-xl shadow-sm">
        <div>
          <h1 className="font-headline-lg text-2xl text-on-surface">New Story</h1>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => handleSave("draft")} className="rounded-full gap-2">
            <Save className="w-4 h-4" /> Save Draft
          </Button>
          <Button onClick={() => handleSave("published")} className="bg-primary hover:bg-primary/90 text-on-primary rounded-full gap-2">
            <Globe className="w-4 h-4" /> Publish
          </Button>
        </div>
      </header>

      {/* AI Generation Box */}
      <GlassCard className="p-6 overflow-visible">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 ai-gradient-text" />
          <h2 className="font-headline-lg text-xl text-on-surface">AI Generation Engine</h2>
        </div>

        <div className="flex gap-2 mb-4 bg-surface-container-low p-1 rounded-xl w-fit">
          <button 
            onClick={() => setMode("ai_topic")}
            className={`px-4 py-2 text-sm font-label-md rounded-lg flex items-center gap-2 transition-all ${mode === "ai_topic" ? "bg-surface-container-lowest shadow-sm text-primary" : "text-on-surface-variant hover:text-on-surface"}`}
          >
            <Type className="w-4 h-4" /> Topic Idea
          </button>
          <button 
            onClick={() => setMode("ai_youtube")}
            className={`px-4 py-2 text-sm font-label-md rounded-lg flex items-center gap-2 transition-all ${mode === "ai_youtube" ? "bg-surface-container-lowest shadow-sm text-[#FF0000]" : "text-on-surface-variant hover:text-on-surface"}`}
          >
            <Youtube className="w-4 h-4" /> YouTube Link
          </button>
        </div>

        <div className="flex gap-4 items-start">
          <div className="flex-1">
            <input 
              type="text" 
              placeholder={mode === "ai_topic" ? "E.g., The architecture of modern LLMs..." : "https://youtube.com/watch?v=..."}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isGenerating}
              className="w-full bg-surface border border-outline-variant/50 rounded-xl px-4 py-4 focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md shadow-inner"
            />
            {error && <p className="text-error text-sm mt-2 font-body-md">{error}</p>}
          </div>
          <Button 
            onClick={handleGenerate}
            disabled={isGenerating || !inputValue}
            className="ai-gradient-border bg-surface-container-lowest h-[58px] px-8 rounded-xl font-label-md shadow-md hover:shadow-lg transition-all"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                Generating...
              </span>
            ) : (
              "Generate"
            )}
          </Button>
        </div>
      </GlassCard>

      {/* Editor Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-6">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-label-md text-on-surface-variant uppercase tracking-wider mb-1 block">Title</label>
                <input 
                  type="text" 
                  value={blogData.title}
                  onChange={(e) => setBlogData({...blogData, title: e.target.value})}
                  className="w-full bg-transparent border-none text-4xl font-headline-xl text-on-surface placeholder:text-outline/50 focus:outline-none"
                  placeholder="Article Title..."
                />
              </div>
              
              <div>
                <label className="text-xs font-label-md text-on-surface-variant uppercase tracking-wider mb-1 block">Subtitle</label>
                <input 
                  type="text" 
                  value={blogData.subtitle}
                  onChange={(e) => setBlogData({...blogData, subtitle: e.target.value})}
                  className="w-full bg-transparent border-none text-xl font-body-lg text-on-surface-variant placeholder:text-outline/50 focus:outline-none"
                  placeholder="Compelling subtitle..."
                />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-0 overflow-hidden">
             <div className="bg-surface-container-low px-4 py-2 border-b border-outline-variant/30 font-label-md text-on-surface-variant text-sm flex gap-4">
                <button className="text-primary border-b-2 border-primary">Markdown</button>
                <button className="hover:text-on-surface">Preview</button>
             </div>
             <Textarea 
                value={blogData.content}
                onChange={(e) => setBlogData({...blogData, content: e.target.value})}
                className="w-full min-h-[600px] bg-surface-bright border-none p-6 font-mono text-sm text-on-surface focus-visible:ring-0 resize-y"
                placeholder="Write your content here or use AI to generate..."
             />
          </GlassCard>
        </div>

        {/* Sidebar Metadata */}
        <div className="space-y-6">
          <GlassCard className="p-6">
            <h3 className="font-headline-lg text-lg mb-4">Metadata</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-label-md text-on-surface-variant mb-1 block">Excerpt</label>
                <Textarea 
                  value={blogData.excerpt}
                  onChange={(e) => setBlogData({...blogData, excerpt: e.target.value})}
                  className="w-full bg-surface text-sm font-body-md"
                  rows={3}
                />
              </div>
              <div>
                <label className="text-xs font-label-md text-on-surface-variant mb-1 block">AI Summary</label>
                <Textarea 
                  value={blogData.ai_summary}
                  onChange={(e) => setBlogData({...blogData, ai_summary: e.target.value})}
                  className="w-full bg-surface text-sm font-body-md border-primary/30"
                  rows={4}
                />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-headline-lg text-lg mb-4">SEO</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-label-md text-on-surface-variant mb-1 block">SEO Title</label>
                <input 
                  type="text" 
                  value={blogData.seo_title}
                  onChange={(e) => setBlogData({...blogData, seo_title: e.target.value})}
                  className="w-full bg-surface border border-outline-variant/50 rounded-lg px-3 py-2 text-sm focus:border-primary outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-label-md text-on-surface-variant mb-1 block">Meta Description</label>
                <Textarea 
                  value={blogData.meta_description}
                  onChange={(e) => setBlogData({...blogData, meta_description: e.target.value})}
                  className="w-full bg-surface text-sm font-body-md"
                  rows={3}
                />
              </div>
              <div>
                <label className="text-xs font-label-md text-on-surface-variant mb-1 block">Tags (comma separated)</label>
                <input 
                  type="text" 
                  value={blogData.suggested_tags?.join(", ")}
                  onChange={(e) => setBlogData({...blogData, suggested_tags: e.target.value.split(",").map(t => t.trim())})}
                  className="w-full bg-surface border border-outline-variant/50 rounded-lg px-3 py-2 text-sm focus:border-primary outline-none"
                />
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
