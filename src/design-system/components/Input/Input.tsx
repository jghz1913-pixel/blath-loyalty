import * as React from "react";
import { cn } from "@/utils/cn";
import { inputVariants } from "./Input.styles";
import type { InputProps } from "./Input.types";

/**
 * @component Input
 * @description Enterprise Input component for single-line text data collection.
 * 
 * @usage
 * Use for standard text fields, passwords, and search inputs.
 * 
 * @do
 * - Use `suffixNode` for interactive elements like "Show password" buttons.
 * - Use `state="error"` when validation fails in forms.
 * 
 * @dont
 * - Do not use `prefixNode` for interactive elements; it is designed for visual indicators only.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, state, type, prefixNode, suffixNode, ...props }, ref) => {
    if (prefixNode || suffixNode) {
      return (
        <div className="relative flex items-center w-full">
          {prefixNode && (
            <div className="absolute left-3 flex items-center pointer-events-none text-muted-foreground">
              {prefixNode}
            </div>
          )}
          <input
            type={type}
            className={cn(
              inputVariants({ state, className }),
              prefixNode && "pl-10",
              suffixNode && "pr-10"
            )}
            ref={ref}
            {...props}
          />
          {suffixNode && (
            <div className="absolute right-3 flex items-center text-muted-foreground">
              {/* Not pointer-events-none so buttons like "Show Password" can be clicked */}
              {suffixNode}
            </div>
          )}
        </div>
      );
    }

    return (
      <input
        type={type}
        className={cn(inputVariants({ state, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
