export const typography = {
  display: { fontSize: "4.5rem", lineHeight: "1.1", fontWeight: "700", letterSpacing: "-0.02em" },
  h1: { fontSize: "3rem", lineHeight: "1.2", fontWeight: "700", letterSpacing: "-0.02em" },
  h2: { fontSize: "2.25rem", lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.01em" },
  h3: { fontSize: "1.5rem", lineHeight: "1.3", fontWeight: "600", letterSpacing: "-0.01em" },
  bodyLarge: { fontSize: "1.125rem", lineHeight: "1.6", fontWeight: "400", letterSpacing: "0" },
  body: { fontSize: "1rem", lineHeight: "1.5", fontWeight: "400", letterSpacing: "0" },
  caption: { fontSize: "0.875rem", lineHeight: "1.4", fontWeight: "400", letterSpacing: "0.01em" },
  overline: { fontSize: "0.75rem", lineHeight: "1.4", fontWeight: "600", letterSpacing: "0.05em", textTransform: "uppercase" },
  monospace: { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" },
} as const;

export type Typography = typeof typography;
