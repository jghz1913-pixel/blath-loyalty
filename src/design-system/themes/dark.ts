import { colors, typography, spacing, radius, shadows, motion, zIndex, opacities } from "../tokens";

// Dark Theme configuration wrapper.
// Shares the same token structure but CSS variables handle the actual color shift.

export const darkTheme = {
  name: "dark",
  colors: {
    ...colors, 
  },
  typography,
  spacing,
  radius,
  shadows,
  motion,
  zIndex,
  opacities,
} as const;
