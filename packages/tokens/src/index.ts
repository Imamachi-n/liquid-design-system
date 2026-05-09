/**
 * @liquid/tokens
 *
 * Tailwind v4 トークン (CSS-first)。CSS 側が SSOT のため、TS API は最小限。
 * Figma UI Kit (community 1342715840824755935) の Variables と 1:1 同期。
 */

export const radius = {
  sm: "calc(var(--radius) - 4px)",
  md: "calc(var(--radius) - 2px)",
  lg: "var(--radius)",
  xl: "calc(var(--radius) + 4px)",
} as const;

export type RadiusToken = keyof typeof radius;
