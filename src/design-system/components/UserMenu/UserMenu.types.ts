import type * as React from "react";

export interface UserMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The user's full name. */
  name: string;
  /** The user's email address. */
  email: string;
  /** The user's avatar URL. */
  avatarUrl?: string;
}
