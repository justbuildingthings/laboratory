import { Textarea, cn } from "./helix";
import { forwardRef } from "react";
import type { ComponentProps } from "react";

/**
 * The library's Textarea on the same footing as `InputField`: the field's padding and text size,
 * the text cursor, and a white background — without one it shows a tinted panel through. The
 * library also makes every textarea at least 192px tall and stretches it to its container; here it
 * starts at 72px and grows only when the user drags it.
 */
export const TextareaField = forwardRef<HTMLTextAreaElement, ComponentProps<typeof Textarea>>(
  function TextareaField({ className, ...props }, ref) {
    return (
      <Textarea
        ref={ref}
        className={cn(
          "bg-card h-auto min-h-[72px] w-full cursor-text resize-y px-2.5 py-2 text-sm",
          className,
        )}
        {...props}
      />
    );
  },
);
