import { cva } from "class-variance-authority";

export const cardVariants = cva(
  "rounded-lg border bg-card text-card-foreground shadow-sm",
  {
    variants: {
      variant: {
        default: "",
        flat: "shadow-none",
        elevated: "shadow-md border-none",
        interactive: "transition-all hover:shadow-md hover:-translate-y-0.5 cursor-pointer",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);
