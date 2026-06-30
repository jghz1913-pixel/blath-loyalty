import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { spinnerVariants } from "./Spinner.styles";

export interface SpinnerProps 
  extends React.SVGAttributes<SVGSVGElement>, 
    VariantProps<typeof spinnerVariants> {}
