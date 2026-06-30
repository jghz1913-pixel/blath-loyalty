import type * as React from "react";

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** Logo element or image. */
  logo?: React.ReactNode;
  /** Optional workspace name (e.g. "Acme Corp"). */
  workspaceName?: string;
}
