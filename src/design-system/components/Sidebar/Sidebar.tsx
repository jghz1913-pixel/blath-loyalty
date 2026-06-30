import * as React from "react";
import { cn } from "@/utils/cn";
import { 
  sidebarStyles, 
  sidebarHeaderStyles, 
  sidebarContentStyles, 
  sidebarFooterStyles 
} from "./Sidebar.styles";
import type { SidebarProps } from "./Sidebar.types";

/**
 * @component Sidebar
 * @description Enterprise Sidebar layout component.
 * 
 * @usage
 * The desktop wrapper for sidebar navigation. It handles its own internal scroll.
 */
export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ className, logo, workspaceName, children, ...props }, ref) => {
    return (
      <aside ref={ref} className={cn(sidebarStyles, className)} {...props}>
        <div className={sidebarHeaderStyles}>
          {logo}
          {workspaceName && (
            <span className="truncate font-semibold tracking-tight">{workspaceName}</span>
          )}
        </div>
        <nav className={sidebarContentStyles}>
          {children}
        </nav>
      </aside>
    );
  }
);
Sidebar.displayName = "Sidebar";

export const SidebarFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn(sidebarFooterStyles, className)} {...props} />;
  }
);
SidebarFooter.displayName = "SidebarFooter";
