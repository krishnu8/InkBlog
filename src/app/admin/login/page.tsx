"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/custom/GlassCard";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Mock Login
    setTimeout(() => {
      if (email === "admin@inkblog.com" && password === "password") {
        // Set a dummy cookie or local storage if needed, or just redirect
        document.cookie = "mock_admin_auth=true; path=/";
        router.push("/admin");
        router.refresh();
      } else {
        setError("Invalid login credentials. Use admin@inkblog.com / password.");
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-bright p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-headline-xl text-3xl text-on-surface tracking-tight mb-2">inkBlog Studio</h1>
          <p className="font-body-md text-on-surface-variant">Sign in to your workspace</p>
        </div>

        <GlassCard className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-error-container text-on-error-container p-3 rounded-lg font-body-md text-sm">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="font-label-md text-on-surface">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </div>
            
            <div className="space-y-2">
              <label className="font-label-md text-on-surface">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              />
            </div>

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-on-primary py-6 text-lg rounded-xl"
            >
              {loading ? "Authenticating..." : "Sign In"}
            </Button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
