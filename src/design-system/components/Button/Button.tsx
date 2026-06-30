import * as React from "react";
import { cn } from "@/utils/cn";
import { Spinner } from "../Spinner";
import { buttonVariants } from "./Button.styles";
import type { ButtonProps, IconButtonProps } from "./Button.types";

/**
 * @component Button
 * @description Enterprise Button component for primary and secondary actions.
 * 
 * @usage
 * Use for triggering actions like submitting forms, opening modals, or navigation.
 * 
 * @do
 * - Use `isLoading` and `loadingText` (e.g., "Guardando...") for asynchronous actions.
 * - Stick to the default `md` size for standard forms.
 * 
 * @dont
 * - Do not use `Button` for icon-only triggers; use `IconButton` instead.
 * - Do not use `variant="link"` for standard Next.js routing (use a real `next/link`).
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, fullWidth, isLoading, loadingText, leftIcon, rightIcon, children, disabled, asChild, ...props },
    ref
  ) => {
    // asChild is documented for future architecture. 
    // If true, it should theoretically render a Slot, but for now we fallback to standard button.
    const Comp = "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, fullWidth, className }))}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Spinner size="sm" className="mr-2" />}
        {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {isLoading && loadingText ? loadingText : children}
        {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
      </Comp>
    );
  }
);
Button.displayName = "Button";

/**
 * @component IconButton
 * @description A specialized Button wrapper ensuring perfect square dimensions for icons.
 * 
 * @usage
 * Use for toolbars, pagination arrows, or tight UI spaces where text isn't needed.
 * 
 * @do
 * - ALWAYS provide a descriptive `aria-label`.
 * 
 * @dont
 * - Do not inject text inside this component.
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, className, size = "md", "aria-label": ariaLabel, ...props }, ref) => {
    const iconSizeClasses = {
      xs: "h-7 w-7",
      sm: "h-9 w-9",
      md: "h-10 w-10",
      lg: "h-11 w-11",
      xl: "h-12 w-12",
    };

    return (
      <Button
        ref={ref}
        size={size}
        className={cn("px-0", iconSizeClasses[size || "md"], className)}
        aria-label={ariaLabel}
        {...props}
      >
        {icon}
      </Button>
    );
  }
);
IconButton.displayName = "IconButton";
