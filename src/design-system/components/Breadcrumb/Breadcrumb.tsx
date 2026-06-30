import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { 
  breadcrumbListStyles, 
  breadcrumbItemStyles, 
  breadcrumbLinkStyles, 
  breadcrumbPageStyles 
} from "./Breadcrumb.styles";
import type { BreadcrumbProps } from "./Breadcrumb.types";

/**
 * @component Breadcrumb
 * @description Enterprise Breadcrumb component for hierarchical navigation.
 */
export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, segments, ...props }, ref) => {
    if (!segments?.length) return null;

    return (
      <nav ref={ref} aria-label="breadcrumb" className={className} {...props}>
        <ol className={breadcrumbListStyles}>
          {segments.map((segment, index) => {
            const isLast = index === segments.length - 1;

            return (
              <li key={index} className={breadcrumbItemStyles}>
                {isLast || !segment.href ? (
                  <span
                    role="link"
                    aria-disabled="true"
                    aria-current="page"
                    className={cn(breadcrumbPageStyles)}
                  >
                    {segment.label}
                  </span>
                ) : (
                  <Link href={segment.href} className={breadcrumbLinkStyles}>
                    {segment.label}
                  </Link>
                )}

                {!isLast && (
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }
);
Breadcrumb.displayName = "Breadcrumb";
