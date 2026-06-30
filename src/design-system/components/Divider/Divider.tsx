import * as React from "react";
import { cn } from "@/utils/cn";
import type { DividerProps } from "./Divider.types";

/**
 * @component Divider
 * @description Enterprise Divider component for visual separation.
 * 
 * @usage
 * Use to visually separate distinct sections of content within cards or layouts.
 * 
 * @do
 * - Use `orientation="vertical"` inside flex rows.
 * 
 * @dont
 * - Do not use as a decorative underline for text; use borders instead.
 */
export const Divider = React.forwardRef<HTMLHRElement, DividerProps>(
  ({ className, orientation = "horizontal", ...props }, ref) => (
    <hr
      ref={ref}
      className={cn(
        "shrink-0 bg-border border-none",
        orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        className
      )}
      {...props}
    />
  )
);
Divider.displayName = "Divider";
