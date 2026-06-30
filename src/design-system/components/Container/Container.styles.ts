import { cva } from "class-variance-authority";

export const containerVariants = cva("mx-auto px-4 sm:px-6 lg:px-8 w-full", {
  variants: {
    variant: {
      sm: "max-w-screen-sm",
      md: "max-w-screen-md",
      lg: "max-w-screen-lg",
      xl: "max-w-screen-xl",
      full: "max-w-none",
    },
  },
  defaultVariants: {
    variant: "lg",
  },
});
