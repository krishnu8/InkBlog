"use client";

import { useState } from "react";
import { subscribeToNewsletter } from "@/app/actions/newsletter";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    const result = await subscribeToNewsletter(email);

    if (result.success) {
      setStatus("success");
      setMessage("Thanks for subscribing!");
      setEmail("");
    } else {
      setStatus("error");
      setMessage(result.error || "Failed to subscribe");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          disabled={status === "loading" || status === "success"}
          className="flex-1 bg-surface-container border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body-md disabled:opacity-50"
          required
        />
        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="bg-primary text-on-primary px-6 py-3 rounded-xl font-label-md hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {status === "loading" ? (
            <span className="w-5 h-5 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
          ) : status === "success" ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Joined</span>
            </>
          ) : (
            <>
              <span>Subscribe</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
      {message && (
        <p className={`mt-2 text-sm flex items-center gap-1 ${status === "success" ? "text-green-600 dark:text-green-400" : "text-error"}`}>
          {status === "error" && <AlertCircle className="w-4 h-4" />}
          {message}
        </p>
      )}
    </div>
  );
}
