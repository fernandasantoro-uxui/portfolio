import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "btn inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-[1.1em] [&_svg]:shrink-0 focus-visible:outline-none",
  {
    variants: {
      variant: {
        default: "btn-primary",
        primary: "btn-primary",
        outline: "btn-outline",
        light: "btn-light",
        ghost: "btn-ghost",
      },
      size: {
        default: "h-10 px-4 text-sm rounded-full",
        sm: "h-8 px-3 text-xs rounded-full",
        lg: "h-12 px-6 text-base rounded-full",
        xl: "h-14 px-7 text-base rounded-full",
        md: "h-11 px-5 text-sm rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";

export { buttonVariants };
