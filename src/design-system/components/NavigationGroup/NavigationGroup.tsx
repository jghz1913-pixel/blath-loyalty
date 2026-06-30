import * as React from "react";
import { cn } from "@/utils/cn";
import { navigationGroupStyles, navigationGroupTitleStyles } from "./NavigationGroup.styles";
import type { NavigationGroupProps } from "./NavigationGroup.types";

/**
 * @component NavigationGroup
 * @description Enterprise NavigationGroup for grouping `NavigationItem`s.
 * 
 * @usage
 * Use inside a Sidebar to visually separate sections of the application.
 */
export const NavigationGroup = React.forwardRef<HTMLDivElement, NavigationGroupProps>(
  ({ className, title, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("mb-6", className)} {...props}>
        {title && (
          <h4 className={navigationGroupTitleStyles}>
            {title}
          </h4>
        )}
        <div className={navigationGroupStyles}>
          {children}
        </div>
      </div>
    );
  }
);
NavigationGroup.displayName = "NavigationGroup";
