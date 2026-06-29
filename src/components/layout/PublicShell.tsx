"use client";

import { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { PageTransition } from "@/components/motion/PageTransition";

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col relative">
      <AmbientBackground />
      <Navbar />
      <PageTransition>
        <main className="flex-grow w-full z-10 pt-16">
          {children}
        </main>
      </PageTransition>
      <Footer />
      <MobileNav />
    </div>
  );
}
