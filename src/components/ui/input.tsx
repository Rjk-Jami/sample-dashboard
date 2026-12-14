import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-8 w-full rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs text-white placeholder:text-white/40",
          "backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:border-[var(--accent)] focus-visible:bg-white/[0.1]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
