"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Search, User } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-surface/70 backdrop-blur-xl border-b border-outline-variant/20 shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="flex justify-between items-center max-w-container-max mx-auto px-md h-16">
          <Link href="/" className="text-headline-lg font-headline-lg font-black tracking-tight text-on-surface">
            inkBlog
          </Link>
          
          <div className="hidden md:flex space-x-lg font-body-md text-body-md font-medium">
            <Link href="/categories/essays" className="text-on-surface-variant hover:text-primary transition-colors duration-200">
              Essays
            </Link>
            <Link href="/categories/design" className="text-on-surface-variant hover:text-primary transition-colors duration-200">
              Design
            </Link>
            <Link href="/categories/technology" className="text-on-surface-variant hover:text-primary transition-colors duration-200">
              Technology
            </Link>
          </div>

          <div className="flex items-center space-x-sm">
            <Link href="/search" className="hidden sm:flex text-on-surface-variant hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </Link>
            <Link href="/admin" className="hidden sm:flex text-on-surface-variant hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <button className="bg-primary-container text-on-primary-container px-sm py-xs rounded-full font-label-md hover:bg-primary hover:text-on-primary transition-colors shadow-sm">
              Subscribe
            </button>
          </div>
        </div>
        
        {/* Reading Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-transparent">
          <motion.div
            className="w-full h-full bg-tertiary-fixed-dim origin-left"
            style={{ scaleX }}
          />
        </div>
      </nav>
    </>
  );
}
