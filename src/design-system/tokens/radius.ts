export const radius = {
  none: "0px",
  sm: "calc(var(--radius) - 4px)", // 8px usually
  md: "calc(var(--radius) - 2px)", // 10px usually
  lg: "var(--radius)",             // 12px usually
  xl: "calc(var(--radius) + 4px)", // 16px usually
  full: "9999px",
} as const;

export type Radius = typeof radius;
