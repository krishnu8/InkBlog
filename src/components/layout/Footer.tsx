import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Newsletter } from "@/components/shared/Newsletter";

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full py-xl border-t border-outline-variant/30 mt-auto relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center px-xl max-w-container-max mx-auto gap-md">
        <div className="font-headline-lg text-headline-lg font-black text-on-surface">
          inkBlog
        </div>
        
        <div className="md:col-span-1 space-y-4">
          <h4 className="font-headline-sm text-lg font-bold text-on-surface">Stay Updated</h4>
          <p className="font-body-sm text-on-surface-variant">
            Get the latest essays and technical deep dives delivered straight to your inbox.
          </p>
          <Newsletter />
        </div>

        <div className="flex flex-wrap justify-center gap-md font-body-md text-body-md">
          <Link href="/privacy" className="text-on-surface-variant hover:text-primary underline-offset-4 hover:underline transition-all">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-on-surface-variant hover:text-primary underline-offset-4 hover:underline transition-all">
            Terms of Service
          </Link>
          <Link href="/about" className="text-on-surface-variant hover:text-primary underline-offset-4 hover:underline transition-all">
            About Us
          </Link>
          <Link href="/contact" className="text-on-surface-variant hover:text-primary underline-offset-4 hover:underline transition-all">
            Contact
          </Link>
        </div>
        
        <div className="font-body-md text-sm text-on-surface-variant">
          © {new Date().getFullYear()} inkBlog. Crafted for the curious mind.
        </div>
      </div>
    </footer>
  );
}
