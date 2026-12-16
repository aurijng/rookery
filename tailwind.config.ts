import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: {
    ink: "rgb(var(--ink) / <alpha-value>)",
    paper: "rgb(var(--paper) / <alpha-value>)",
    panel: "rgb(var(--panel) / <alpha-value>)",
    line: "rgb(var(--line) / <alpha-value>)",
    accent: "rgb(var(--accent) / <alpha-value>)",
  }, fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] } } },
} satisfies Config;
