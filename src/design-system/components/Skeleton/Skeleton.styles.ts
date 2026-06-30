import { cva } from "class-variance-authority";

export const skeletonVariants = cva("animate-pulse rounded-md bg-muted", {
  variants: {
    variant: {
      default: "",
      text: "h-4 w-full",
      title: "h-8 w-3/4",
      avatar: "h-10 w-10 rounded-full",
      card: "h-32 w-full",
      button: "h-10 w-24",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});
