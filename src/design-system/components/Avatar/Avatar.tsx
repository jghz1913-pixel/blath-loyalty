import * as React from "react";
import Image from "next/image";
import { cn } from "@/utils/cn";
import { avatarVariants, statusColors } from "./Avatar.styles";
import type { AvatarProps } from "./Avatar.types";

/**
 * @component Avatar
 * @description Enterprise Avatar component for displaying users, businesses, or entities.
 * Utilizes `next/image` for automatic performance optimization.
 * 
 * @usage
 * Use for user profiles, tenant logos, and list items requiring a visual identifier.
 * 
 * @do
 * - Provide descriptive `alt` text.
 * - Provide a `fallbackText` (usually 1-2 letters max) for robust error handling.
 * 
 * @dont
 * - Do not use large layout-shifting sizes without setting an explicit dimension context.
 */
export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, size, src, alt, fallbackText, status, ...props }, ref) => {
    return (
      <div className="relative inline-block" ref={ref}>
        <div className={cn(avatarVariants({ size }), className)} {...props}>
          {src ? (
            <Image
              src={src}
              alt={alt || "Avatar"}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <span className="uppercase">{fallbackText?.slice(0, 2) || "U"}</span>
          )}
        </div>
        {status && (
          <span
            className={cn(
              "absolute bottom-0 right-0 block rounded-full ring-2 ring-background",
              statusColors[status],
              size === "xs" || size === "sm" ? "h-2 w-2" : "h-3 w-3"
            )}
          />
        )}
      </div>
    );
  }
);
Avatar.displayName = "Avatar";
