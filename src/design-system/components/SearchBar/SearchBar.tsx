"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { cn } from "@/utils/cn";
import { Input } from "../Input";
import type { SearchBarProps } from "./SearchBar.types";

/**
 * @component SearchBar
 * @description Enterprise SearchBar with optional Cmd+K hint.
 * 
 * @usage
 * Place in the Topbar for global search, or above tables for local filtering.
 */
export const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  ({ className, showShortcut = true, ...props }, ref) => {
    
    // Future CMD+K hook listener will go here.
    // For now, it's just the UI.

    return (
      <div className={cn("relative w-full sm:max-w-xs", className)}>
        <Input
          ref={ref}
          type="search"
          placeholder="Buscar..."
          prefixNode={<Search className="h-4 w-4" />}
          suffixNode={
            showShortcut ? (
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                <span className="text-xs">⌘</span>K
              </kbd>
            ) : undefined
          }
          {...props}
        />
      </div>
    );
  }
);
SearchBar.displayName = "SearchBar";
