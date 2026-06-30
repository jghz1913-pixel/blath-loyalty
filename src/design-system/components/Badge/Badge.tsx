import * as React from "react";
import { cn } from "@/utils/cn";
import { badgeVariants } from "./Badge.styles";
import type { BadgeProps } from "./Badge.types";

/**
 * @component Badge
 * @description Enterprise Badge component for status indicators and categorization tags.
 * 
 * @usage
 * Use for non-interactive metadata like status (Active/Pending), tags, or counts.
 * 
 * @do
 * - Match the semantic color to the status (e.g., success for Active).
 * - Keep the text short and concise.
 * 
 * @dont
 * - Do not use as a clickable button (use a small Button instead).
 */
export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
