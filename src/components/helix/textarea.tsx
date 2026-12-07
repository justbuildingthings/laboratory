import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "./cn";

const textAreaVariants = cva(
  "flex min-h-48 w-full h-full disabled:border-muted disabled:text-muted-foreground disabled:bg-muted border p-3 focus-visible:outline-none disabled:cursor-not-allowed placeholder:text-input",
  {
    variants: {
      variant: {
        default: "border-input bg-background focus:border-primary",
        underline: "border-0 border-b",
        blue: "border-cj-blue-300 bg-cj-blue-50 text-cj-blue placeholder:text-cj-blue-200",
        red: "border-cj-red-300 bg-cj-red-50 text-cj-red placeholder:text-cj-red-200",
        yellow: "border-cj-yellow-300 bg-cj-yellow-50",
      },
      radius: {
        default: "rounded",
        none: "rounded-none",
        lg: "rounded-lg",
        full: "rounded-3xl",
      },
    },
    defaultVariants: {
      variant: "default",
      radius: "default",
    },
  },
);

export interface TextareaProps
  extends React.ComponentProps<"textarea">, VariantProps<typeof textAreaVariants> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant, radius, ...props }, ref) => (
    <textarea
      className={cn(textAreaVariants({ variant, radius, className }))}
      ref={ref}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

export { Textarea };
