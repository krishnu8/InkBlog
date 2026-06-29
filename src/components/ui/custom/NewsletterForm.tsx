"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    // Simulate API call to 3rd party newsletter service
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1000);
  };

  return (
    <div className="bg-surface p-md rounded-xl border border-outline-variant/20 shadow-sm">
      <h4 className="font-headline-lg text-xl text-on-surface mb-xs">Subscribe to the future</h4>
      <p className="font-body-md text-sm text-on-surface-variant mb-md">
        Get weekly deep dives into AI architecture and engineering.
      </p>
      
      {status === "success" ? (
        <div className="bg-primary/10 text-primary p-3 rounded-lg font-label-md text-center">
          Thanks for subscribing!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-sm">
          <input 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Your email address"
            className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-3 py-2 font-body-md text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
          />
          <Button 
            type="submit" 
            disabled={status === "loading"}
            className="w-full bg-on-surface text-surface-container-lowest font-label-md hover:bg-on-surface-variant transition-colors"
          >
            {status === "loading" ? "Subscribing..." : "Subscribe"}
          </Button>
        </form>
      )}
    </div>
  );
}
