import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string;
}

export function SearchBar({ containerClassName, className, ...props }: SearchBarProps) {
  return (
    <div className={cn("relative w-full group", containerClassName)}>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors w-5 h-5" />
      <input 
        type="text" 
        className={cn(
          "w-full bg-surface-container-low border border-outline-variant/50 rounded-full py-3 pl-12 pr-4 text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-body-md shadow-sm",
          className
        )}
        {...props}
      />
    </div>
  );
}
