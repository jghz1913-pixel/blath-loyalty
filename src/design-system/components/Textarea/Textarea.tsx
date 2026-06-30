import * as React from "react";
import { cn } from "@/utils/cn";
import { textareaVariants } from "./Textarea.styles";
import type { TextareaProps } from "./Textarea.types";

/**
 * @component Textarea
 * @description Enterprise Textarea component for multi-line text input.
 * 
 * @usage
 * Use for descriptions, comments, or any long-form text collection.
 * 
 * @do
 * - Pair with a `<Label>` component for accessibility.
 * 
 * @dont
 * - Do not use for short data (e.g. names, emails) where `Input` is sufficient.
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, state, ...props }, ref) => {
    return (
      <textarea
        className={cn(textareaVariants({ state, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";
