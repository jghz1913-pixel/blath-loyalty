import { cva } from "class-variance-authority";

export const navigationItemVariants = cva(
  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: {
      isActive: {
        true: "bg-primary/10 text-primary",
        false: "text-muted-foreground hover:bg-accent hover:text-foreground",
      },
    },
    defaultVariants: {
      isActive: false,
    },
  }
);
