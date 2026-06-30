import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { inputVariants } from "./Input.styles";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {
  /** Node to render inside the input on the left side (e.g. search icon). */
  prefixNode?: React.ReactNode;
  /** Node to render inside the input on the right side. Interactive by default. */
  suffixNode?: React.ReactNode;
}
