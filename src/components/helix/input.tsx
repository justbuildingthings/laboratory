import * as React from "react";

import { cn } from "./cn";

export interface InputProps extends React.ComponentProps<"input"> {
  bordered?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, bordered, ...props }, ref) => {
    const borderStyle = bordered
      ? "border border-gray-300 focus:border-gray-400 focus:ring-2 focus:ring-gray-200"
      : "";

    return (
      <input
        type={type}
        className={cn(
          "placeholder:text-input flex p-3 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:cursor-not-allowed",
          borderStyle,
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";

export { Input };
