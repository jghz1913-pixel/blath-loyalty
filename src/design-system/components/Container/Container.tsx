import * as React from "react";
import { cn } from "@/utils/cn";
import { containerVariants } from "./Container.styles";
import type { ContainerProps } from "./Container.types";

/**
 * @component Container
 * @description Enterprise Container component for layout wrapping and responsive max-widths.
 * 
 * @usage
 * Use as the main wrapper for page content to ensure it doesn't stretch infinitely on ultra-wide screens.
 * 
 * @do
 * - Choose the semantic size (`sm`, `md`, `lg`, `xl`, `full`) that matches the content density.
 * 
 * @dont
 * - Do not nest Containers unless strictly required for a sub-layout breakout.
 */
export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(containerVariants({ variant }), className)}
        {...props}
      />
    );
  }
);
Container.displayName = "Container";
