import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-xs font-medium transition-all cursor-pointer disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        glass:
          "border border-white/15 bg-white/[0.08] text-white/90 hover:bg-white/[0.15] hover:border-white/28 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]",
        accent:
          "border border-[var(--accent)]/70 bg-[var(--accent-soft)] text-white hover:bg-[var(--accent)]/35 shadow-[0_0_20px_-6px_var(--accent-glow)]",
        ghost: "text-white/75 hover:bg-white/10 hover:text-white",
      },
      size: {
        default: "h-8 px-3.5 py-1.5",
        sm: "h-7 px-2.5 text-[11px]",
        icon: "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "glass",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
