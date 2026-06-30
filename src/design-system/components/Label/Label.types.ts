import type * as React from "react";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  /** If true, appends a red asterisk indicating necessity. */
  required?: boolean;
  /** If true, appends "(opcional)" text for clear UX. */
  optional?: boolean;
}
