import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { buttonVariants } from "./Button.styles";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** If true, shows a spinner and disables the button. */
  isLoading?: boolean;
  /** Text to show when loading. Replaces children if provided. */
  loadingText?: string;
  /** Icon to display on the left side of the text. */
  leftIcon?: React.ReactNode;
  /** Icon to display on the right side of the text. */
  rightIcon?: React.ReactNode;
  /** 
   * Prepared for future Radix Slot support (polymorphism).
   * Not implemented yet. When true, the button will merge its props onto its immediate child.
   */
  asChild?: boolean;
}

export interface IconButtonProps extends Omit<ButtonProps, "leftIcon" | "rightIcon" | "children" | "loadingText"> {
  /** The icon to display centered in the button. */
  icon: React.ReactNode;
  /** Required accessibility label since there is no text. */
  "aria-label": string;
}
