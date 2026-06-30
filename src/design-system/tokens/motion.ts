export const motion = {
  durations: {
    fast: "150ms",
    normal: "300ms",
    slow: "500ms",
    slower: "700ms",
  },
  easing: {
    linear: "linear",
    in: "cubic-bezier(0.4, 0, 1, 1)",
    out: "cubic-bezier(0, 0, 0.2, 1)",
    inOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    // Apple/Framer style spring easing approximations
    spring: "cubic-bezier(0.175, 0.885, 0.32, 1.275)", 
    smooth: "cubic-bezier(0.25, 1, 0.5, 1)",
  }
} as const;

export type Motion = typeof motion;
