"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { fetchComments, postComment } from "@/app/actions/comments";

interface Comment {
  id: string;
  author_name: string;
  content: string;
  created_at: string;
}

export function Comments({ blogId, initialComments = [] }: { blogId: string, initialComments?: Comment[] }) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "submitting" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    async function loadComments() {
      setStatus("loading");
      const res = await fetchComments(blogId);
      if (res.success && res.data) {
        setComments(res.data as Comment[]);
      }
      setStatus("idle");
    }
    loadComments();
  }, [blogId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !authorName.trim()) return;

    setStatus("submitting");
    setErrorMsg("");

    const res = await postComment(blogId, authorName, newComment);
    
    if (res.success && res.data) {
      setComments([res.data as Comment, ...comments]);
      setNewComment("");
    } else {
      setErrorMsg(res.error || "Failed to post comment");
    }
    setStatus("idle");
  };

  return (
    <div className="mt-16 pt-8 border-t border-outline-variant/30">
      <h3 className="font-headline-lg text-2xl mb-6 text-on-surface">Discussion ({comments.length})</h3>
      
      <form onSubmit={handleSubmit} className="mb-10 bg-surface-container-low p-6 rounded-2xl border border-outline-variant/20">
        <h4 className="font-label-md font-semibold mb-4 text-on-surface">Leave a comment</h4>
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Your name" 
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            required
            disabled={status === "submitting"}
            className="w-full md:w-1/2 bg-surface border border-outline-variant/50 rounded-lg px-4 py-2 font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none disabled:opacity-50"
          />
          <Textarea 
            placeholder="Share your thoughts..." 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
            disabled={status === "submitting"}
            className="min-h-[100px] bg-surface border border-outline-variant/50 rounded-lg px-4 py-3 font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-y disabled:opacity-50"
          />
          {errorMsg && <p className="text-error text-sm">{errorMsg}</p>}
          <div className="flex justify-end">
            <Button type="submit" disabled={status === "submitting"} className="bg-primary hover:bg-primary/90 text-on-primary rounded-full px-6 disabled:opacity-50">
              {status === "submitting" ? "Posting..." : "Post Comment"}
            </Button>
          </div>
        </div>
      </form>

      <div className="space-y-6">
        {status === "loading" && comments.length === 0 ? (
          <div className="animate-pulse space-y-4">
            <div className="h-20 bg-surface-container-low rounded-xl"></div>
            <div className="h-20 bg-surface-container-low rounded-xl"></div>
          </div>
        ) : comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            <Avatar className="w-10 h-10 border border-outline-variant/20">
              <AvatarFallback className="bg-primary-container text-on-primary-container font-label-md">
                {comment.author_name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-label-md font-bold text-on-surface">{comment.author_name}</span>
                <span className="text-xs font-body-md text-on-surface-variant">
                  {new Date(comment.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="font-body-md text-on-surface-variant text-[15px] leading-relaxed whitespace-pre-wrap">
                {comment.content}
              </p>
            </div>
          </div>
        ))}
        {status !== "loading" && comments.length === 0 && (
          <p className="text-on-surface-variant font-body-md text-center py-8">
            Be the first to share your thoughts!
          </p>
        )}
      </div>
    </div>
  );
}
