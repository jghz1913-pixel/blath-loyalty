import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { avatarVariants } from "./Avatar.styles";

export interface AvatarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {
  /** Source URL for the image. Uses next/image internally. */
  src?: string;
  /** Alt text for accessibility. */
  alt?: string;
  /** Initials or short text to display if the image fails or is missing. */
  fallbackText?: string;
  /** Optional online/offline status indicator. */
  status?: "online" | "offline" | "away" | "busy";
}
