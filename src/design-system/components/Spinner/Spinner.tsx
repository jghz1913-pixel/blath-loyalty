import * as React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";
import { spinnerVariants } from "./Spinner.styles";
import type { SpinnerProps } from "./Spinner.types";

/**
 * @component Spinner
 * @description Enterprise Spinner component for loading states.
 * 
 * @usage
 * Use for global loading states, button loading, and small asynchronous operations.
 * 
 * @do
 * - Match the size of the spinner to the surrounding text/icons.
 * 
 * @dont
 * - Do not use multiple large spinners on the same page (use Skeletons instead).
 */
export const Spinner = React.forwardRef<SVGSVGElement, SpinnerProps>(
  ({ className, size, ...props }, ref) => {
    return (
      <Loader2
        ref={ref}
        className={cn(spinnerVariants({ size }), className)}
        {...props}
      />
    );
  }
);
Spinner.displayName = "Spinner";
