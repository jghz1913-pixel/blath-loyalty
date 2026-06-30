import type * as React from "react";

export interface NavigationGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional title for the group of links (e.g. "OVERVIEW"). */
  title?: string;
}
