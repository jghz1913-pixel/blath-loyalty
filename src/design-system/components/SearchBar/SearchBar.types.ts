import type * as React from "react";
import type { InputProps } from "../Input";

export interface SearchBarProps extends Omit<InputProps, "prefixNode" | "suffixNode"> {
  /** If true, displays the Cmd+K shortcut hint. */
  showShortcut?: boolean;
}
