import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { cardVariants } from "./Card.styles";

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}
