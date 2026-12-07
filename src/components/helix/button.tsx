import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import React from "react";

import { cn } from "./cn";
import { CP_VARIANTS } from "./variants";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded transition-colors focus-visible:outline-hidden disabled:pointer-events-none disabled:bg-warmgray-100 disabled:text-warmgray-400",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/75 active:bg-primary-strong",
        decide:
          "bg-secondary text-secondary-foreground hover:bg-secondary/75 active:bg-secondary-strong",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/75 active:bg-destructive-strong",
        caution: "bg-caution text-caution-foreground hover:bg-caution/75 active:bg-caution-strong",

        outline:
          "border border-[var(--base-input)] text-[var(--base-foreground)] bg-[var(--custom-background-dark-input-30)] shadow-[var(--shadowxsoffset-x)_var(--shadowxsoffset-y)_var(--shadowxsblur-radius)_var(--shadowxsspread-radius)_var(--shadowxscolor)] hover:border-primary/75 hover:text-[var(--base-foreground)]/75 active:border-primary-strong active:text-[var(--base-foreground)]",
        "outline-decide":
          "border border-secondary text-secondary bg-background hover:border-secondary/75 hover:text-secondary/75 active:border-secondary-strong active:text-secondary-strong",
        "outline-destructive":
          "border border-destructive text-destructive bg-background hover:border-destructive/75 hover:text-destructive/75 active:border-destructive-strong active:text-destructive-strong",
        "outline-caution":
          "border border-caution text-caution bg-background hover:border-caution/75 hover:text-caution/75 active:border-caution-strong active:text-caution-strong",

        link: "text-primary hover:text-primary/75 active:text-primary-strong",
        "link-decide":
          "text-secondary underline-offset-4 hover:underline hover:text-secondary/75 active:text-secondary-strong",
        "link-destructive":
          "text-destructive underline-offset-4 hover:underline hover:text-destructive/75 active:text-destructive-strong",
        "link-caution":
          "text-caution underline-offset-4 hover:underline hover:text-caution/75 active:text-caution-strong",

        ghost: "",

        [CP_VARIANTS.BUTTON.PRIMARY]:
          "bg-cj-blue text-white hover:bg-cj-blue-600 active:bg-cj-blue-700",
        [CP_VARIANTS.BUTTON.SECONDARY]:
          "bg-cj-purple text-white hover:bg-cj-purple-600 active:bg-cj-purple-700",
        [CP_VARIANTS.BUTTON.DANGER]:
          "bg-cj-red text-white hover:bg-cj-red-600 active:bg-cj-red-700",
        [CP_VARIANTS.BUTTON.SUCCESS]:
          "bg-cj-green text-white hover:bg-cj-green-600 active:bg-cj-green-700",
        [CP_VARIANTS.BUTTON.WARNING]:
          "bg-cj-yellow text-black hover:bg-cj-yellow-600 active:bg-cj-yellow-700",
        [CP_VARIANTS.BUTTON.OUTLINE]:
          "border-2 border-cj-blue text-cj-blue bg-background hover:bg-cj-blue-50",
        [CP_VARIANTS.BUTTON.GHOST]: "hover:bg-warmgray-100 hover:text-cj-blue",
      },
      size: {
        default: "px-4 py-2",
        sm: "px-3 py-1",
        lg: "px-6 py-3",
        icon: "p-2",
        "icon-sm": "p-1",
        "icon-lg": "p-3",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        default: "rounded",
        lg: "rounded-lg",
        full: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      radius: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, radius, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, radius, className }))}
        ref={ref}
        type={props.type ?? "button"}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
