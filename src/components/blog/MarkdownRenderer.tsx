import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { cn } from "@/lib/utils";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
  return (
    <article className={cn("prose prose-lg dark:prose-invert max-w-none font-body-lg text-on-surface content-serif", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug, rehypeHighlight]}
        components={{
          h2: ({ node, ...props }) => <h2 className="font-headline-lg font-bold text-on-surface mt-10 mb-4" {...props} />,
          h3: ({ node, ...props }) => <h3 className="font-headline-lg text-2xl font-semibold text-on-surface mt-8 mb-3" {...props} />,
          p: ({ node, ...props }) => <p className="mb-6 leading-relaxed text-on-surface-variant text-[20px]" {...props} />,
          a: ({ node, ...props }) => <a className="text-primary hover:text-primary-fixed-variant underline underline-offset-4 transition-colors" {...props} />,
          blockquote: ({ node, ...props }) => (
            <blockquote className="border-l-4 border-primary pl-6 my-8 italic text-on-surface-variant font-serif bg-surface-container-low p-4 rounded-r-lg" {...props} />
          ),
          img: ({ node, ...props }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="rounded-xl shadow-md w-full my-8 object-cover" {...props} alt={props.alt || "Article image"} />
          ),
          pre: ({ node, ...props }) => (
            <pre className="p-4 rounded-xl bg-[#0d1117] overflow-x-auto my-6 text-sm font-sans" {...props} />
          ),
          code: ({ node, inline, ...props }: any) => 
            inline ? (
              <code className="bg-surface-container px-1.5 py-0.5 rounded text-sm text-secondary font-sans" {...props} />
            ) : (
              <code {...props} />
            ),
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
