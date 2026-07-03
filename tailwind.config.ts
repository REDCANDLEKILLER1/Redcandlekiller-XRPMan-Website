import type { Config } from "tailwindcss";

// ─────────────────────────────────────────────────────────────
// XRPMan design tokens — single source of the visual system.
// Palette (locked): black / near-black surfaces, #00FF00 primary
// accent, white typography, restrained graphite panels/borders.
// ─────────────────────────────────────────────────────────────
const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        xr: {
          // Surfaces
          black: "#000000",
          ink: "#050705", // near-black page base, faint green cast
          panel: "#0B0F0B", // card / panel surface
          raised: "#111611", // raised panel / hover surface
          // Graphite structure
          graphite: "#232823",
          line: "#1A1F1A", // default borders
          steel: "#3A413A", // stronger borders / dividers
          // Accent
          green: "#00FF00", // primary accent — locked
          greenDim: "#00C853", // hover / secondary accent
          greenFaint: "#0A2F0A", // accent-tinted fills
          // Typography
          text: "#F2F5F2",
          mist: "#9CA89C", // secondary text
          dim: "#5C665C", // tertiary / labels
        },
        status: {
          live: "#00FF00",
          beta: "#7DE7A0",
          testnet: "#57C7FF",
          build: "#FFC857",
          experiment: "#C792EA",
          future: "#9CA89C",
          archived: "#5C665C",
        },
        severity: {
          info: "#57C7FF",
          warning: "#FFC857",
          error: "#FF5C5C",
          critical: "#FF2E2E",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "0.75rem",
        badge: "0.25rem",
      },
      boxShadow: {
        // Restrained glow — visible but never neon-soup.
        glow: "0 0 0 1px rgba(0,255,0,0.15), 0 12px 48px -18px rgba(0,255,0,0.25)",
        "glow-sm": "0 0 0 1px rgba(0,255,0,0.20), 0 0 18px -6px rgba(0,255,0,0.35)",
        panel: "0 1px 0 0 rgba(255,255,255,0.03) inset, 0 16px 40px -24px rgba(0,0,0,0.9)",
      },
      backgroundImage: {
        "hud-grid":
          "linear-gradient(rgba(0,255,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,0,0.04) 1px, transparent 1px)",
        "green-fade":
          "radial-gradient(ellipse at 50% 0%, rgba(0,255,0,0.08), transparent 65%)",
      },
      backgroundSize: {
        grid: "32px 32px",
      },
      maxWidth: {
        site: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
