import * as React from "react";
import Link from "next/link";
import { cn } from "@/utils/cn";
import { navigationItemVariants } from "./NavigationItem.styles";
import type { NavigationItemProps } from "./NavigationItem.types";

/**
 * @component NavigationItem
 * @description Enterprise NavigationItem for Sidebars and Drawers.
 * 
 * @usage
 * Use as a building block for navigation menus.
 */
export const NavigationItem = React.forwardRef<HTMLAnchorElement, NavigationItemProps>(
  ({ className, href, label, icon, isActive, ...props }, ref) => {
    return (
      <Link
        href={href}
        ref={ref}
        className={cn(navigationItemVariants({ isActive }), className)}
        {...props}
      >
        {icon && (
          <span className="flex h-5 w-5 shrink-0 items-center justify-center">
            {icon}
          </span>
        )}
        <span className="truncate">{label}</span>
      </Link>
    );
  }
);
NavigationItem.displayName = "NavigationItem";
