import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        carbon: "#1B1F23",
        carbonLight: "#242A30",
        panel: "#2C333A",
        bone: "#F5F1E8",
        boneDim: "#E4DECF",
        amber: "#E8A33D",
        steel: "#5C7A99",
        ok: "#4C9A6A",
        alert: "#C1524B",
      },
      fontFamily: {
        display: [
          '"Oswald"',
          '"Barlow Condensed"',
          '"Arial Narrow"',
          "sans-serif",
        ],
        body: [
          '"Inter"',
          "-apple-system",
          '"Segoe UI"',
          '"Helvetica Neue"',
          "sans-serif",
        ],
        mono: [
          '"IBM Plex Mono"',
          '"SF Mono"',
          '"Roboto Mono"',
          '"Courier New"',
          "monospace",
        ],
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.035) 1px, transparent 0)",
      },
      backgroundSize: {
        grain: "10px 10px",
      },
    },
  },
  plugins: [],
};

export default config;
