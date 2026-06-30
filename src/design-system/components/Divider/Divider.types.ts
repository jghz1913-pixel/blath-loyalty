import type * as React from "react";

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  /** The axis the divider should separate. */
  orientation?: "horizontal" | "vertical";
}
