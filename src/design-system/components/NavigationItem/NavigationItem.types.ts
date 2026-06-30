import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { navigationItemVariants } from "./NavigationItem.styles";

export interface NavigationItemProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof navigationItemVariants> {
  /** Target URL for the navigation item. Uses next/link internally. */
  href: string;
  /** Label to display for the navigation item. */
  label: string;
  /** Optional icon to display before the label. */
  icon?: React.ReactNode;
  /** Whether the item is currently active. */
  isActive?: boolean;
}
