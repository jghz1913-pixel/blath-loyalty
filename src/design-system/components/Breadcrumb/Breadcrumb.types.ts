import type * as React from "react";

export interface BreadcrumbSegment {
  label: string;
  href?: string;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  /** The segments of the breadcrumb trail. */
  segments: BreadcrumbSegment[];
}
