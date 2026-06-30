export const colors = {
  primary: "hsl(var(--primary))",
  primaryForeground: "hsl(var(--primary-foreground))",
  secondary: "hsl(var(--secondary))",
  secondaryForeground: "hsl(var(--secondary-foreground))",
  success: "hsl(var(--success, 142.1 76.2% 36.3%))",
  warning: "hsl(var(--warning, 38 92% 50%))",
  danger: "hsl(var(--destructive))",
  info: "hsl(var(--info, 221.2 83.2% 53.3%))",
  background: "hsl(var(--background))",
  surface: "hsl(var(--popover))",
  card: "hsl(var(--card))",
  border: "hsl(var(--border))",
  textPrimary: "hsl(var(--foreground))",
  textSecondary: "hsl(var(--muted-foreground))",
  disabled: "hsl(var(--muted))",
} as const;

export type Colors = typeof colors;
