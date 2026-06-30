export const spacing = {
  0: "0px",
  1: "0.25rem",   // 4px
  2: "0.5rem",    // 8px
  3: "0.75rem",   // 12px
  4: "1rem",      // 16px
  5: "1.25rem",   // 20px
  6: "1.5rem",    // 24px
  8: "2rem",      // 32px
  10: "2.5rem",   // 40px
  12: "3rem",     // 48px
  16: "4rem",     // 64px
  20: "5rem",     // 80px
  24: "6rem",     // 96px
  32: "8rem",     // 128px
} as const;

export const grid = {
  columns: 12,
  gap: {
    sm: spacing[4],
    md: spacing[6],
    lg: spacing[8],
  },
  container: {
    maxWidth: "1400px",
    padding: spacing[8],
  }
} as const;

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1400px",
} as const;

export type Spacing = typeof spacing;
export type Grid = typeof grid;
export type Breakpoints = typeof breakpoints;
