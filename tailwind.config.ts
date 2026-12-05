import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#EFE8DD",
        teal: "#76ABAE",
        charcoal: "#303841",
        orange: "#FF5722",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { site: "1360px" },
      letterSpacing: { label: "0.22em" },
    },
  },
  plugins: [],
};
export default config;
