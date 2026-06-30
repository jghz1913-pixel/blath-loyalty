import { colors, typography, spacing, radius, shadows, motion, zIndex, opacities } from "../tokens";

// If we need strict JS values for charts or canvas in the future, we can map them here.
// For now, our theme relies on CSS variables populated by Tailwind, 
// so this object serves as the Light Theme configuration wrapper.

export const lightTheme = {
  name: "light",
  colors: {
    ...colors, // Mapped to CSS variables
  },
  typography,
  spacing,
  radius,
  shadows,
  motion,
  zIndex,
  opacities,
} as const;

export type Theme = typeof lightTheme;
