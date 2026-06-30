import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { containerVariants } from "./Container.styles";

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {}
