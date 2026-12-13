import type { CSSProperties } from "react";

/** Text style on the page type scale: size / line-height. */
type TextStyle = Pick<CSSProperties, "fontSize" | "lineHeight" | "letterSpacing">;

const ink = "#141414";

const text = (size: number, line: number): TextStyle => ({
  fontSize: size + "px",
  lineHeight: line + "px",
  letterSpacing: "normal",
});

/**
 * Neutral light stand-in for useGrokTheme(). Sizes follow the page type scale
 * (body1 16/24, body2 13/18, table 15/22, label 12/16, headings 24/30 and 20/26).
 * Secondary and tertiary ink are 60% and 40%; borders and hover washes use the
 * same ink at 15% and 6%.
 */
export const theme = {
  kind: "light" as const,
  font: {
    family: 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    heading1: text(30, 36),
    heading2: text(24, 30),
    heading3: text(20, 26),
    body1: text(16, 24),
    subtext: text(14, 20),
    table: text(15, 22),
    metric: text(24, 30),
    body2: text(13, 18),
    label: text(12, 16),
    caption: text(11, 16),
    code: text(13, 20),
  },
  weight: {
    regular: 400 as const,
    medium: 500 as const,
    semibold: 600 as const,
  },
  radius: {
    sm: 4 as const,
    md: 8 as const,
    lg: 12 as const,
    xl: 16 as const,
    full: 9999 as const,
  },
  bg: {
    base: "#ffffff",
    subtle: "#f7f7f7",
    elevated: "#ffffff",
  },
  text: {
    primary: ink,
    secondary: "rgba(20, 20, 20, 0.6)",
    tertiary: "rgba(20, 20, 20, 0.4)",
    onColor: "#ffffff",
    onPrimary: "#ffffff",
  },
  fill: {
    primary: ink,
    hover: "rgba(20, 20, 20, 0.06)",
    pressed: "rgba(20, 20, 20, 0.09)",
    secondary: "rgba(20, 20, 20, 0.09)",
  },
  border: {
    subtle: "rgba(20, 20, 20, 0.05)",
    weak: "rgba(20, 20, 20, 0.1)",
    default: "rgba(20, 20, 20, 0.15)",
    strong: "rgba(20, 20, 20, 0.3)",
    focus: "rgba(20, 20, 20, 0.4)",
  },
};

export function useGrokTheme() {
  return theme;
}
