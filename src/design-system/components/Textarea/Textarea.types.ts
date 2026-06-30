import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { textareaVariants } from "./Textarea.styles";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {}
