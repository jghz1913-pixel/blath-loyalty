import * as React from "react";
import { cn } from "@/utils/cn";
import { skeletonVariants } from "./Skeleton.styles";
import type { SkeletonProps } from "./Skeleton.types";

/**
 * @component Skeleton
 * @description Enterprise Skeleton component for loading states.
 * 
 * @usage
 * Use as a placeholder for content that is loading asynchronously via React Suspense or RSC.
 * 
 * @do
 * - Match the skeleton shape closely to the final content (e.g. use `variant="avatar"` for profile pics).
 * 
 * @dont
 * - Do not overuse; sometimes a single Spinner is better than 50 tiny skeletons.
 */
export function Skeleton({ className, variant, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(skeletonVariants({ variant }), className)}
      {...props}
    />
  );
}
