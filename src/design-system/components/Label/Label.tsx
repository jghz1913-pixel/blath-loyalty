import * as React from "react";
import { cn } from "@/utils/cn";
import type { LabelProps } from "./Label.types";

/**
 * @component Label
 * @description Enterprise Label component for form field accessible naming.
 * 
 * @usage
 * Use as the accessible name for Inputs, Textareas, and Switches.
 * 
 * @do
 * - Provide an `htmlFor` prop that matches the child input's `id`.
 * - Use `optional={true}` instead of manually typing "(opcional)".
 * 
 * @dont
 * - Do not use `required` and `optional` simultaneously.
 */
export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, required, optional, children, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    >
      {children}
      {required && <span className="ml-1 text-destructive">*</span>}
      {optional && <span className="ml-1 font-normal text-muted-foreground">(opcional)</span>}
    </label>
  )
);
Label.displayName = "Label";
