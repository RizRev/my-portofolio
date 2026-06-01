import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0f172a",
          light: "#1e293b",
          lighter: "#2d3748",
        },
        accent: {
          DEFAULT: "#a78bfa",
          dim: "#7c3aed",
          bright: "#c4b5fd",
          glow: "#6366f1",
        },
        teal: {
          DEFAULT: "#2dd4bf",
          dim: "#0f766e",
          bright: "#99f6e4",
        },
        text: {
          primary: "#e2e8f0",
          secondary: "#94a3b8",
          tertiary: "#475569",
          accent: "#a78bfa",
        },
        surface: {
          DEFAULT: "#1e293b",
          hover: "#263348",
          border: "#2d3748",
          "border-hover": "#a78bfa",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "shimmer": "linear-gradient(90deg, #6366f1, #a78bfa, #60a5fa, #34d399, #a78bfa, #6366f1)",
        "card-gradient": "linear-gradient(135deg, rgba(167,139,250,0.05), rgba(96,165,250,0.03))",
      },
      backgroundSize: {
        "200": "200% auto",
        "300": "300% auto",
      },
      boxShadow: {
        "glow-sm": "0 0 12px 2px rgba(99, 66, 245, 0.25)",
        "glow-md": "0 0 24px 4px rgba(99, 66, 245, 0.35)",
        "glow-lg": "0 0 40px 8px rgba(99, 66, 245, 0.45)",
        "card": "0 4px 24px rgba(0, 0, 0, 0.4)",
        "card-hover": "0 8px 40px rgba(0, 0, 0, 0.6)",
      },
      animation: {
        "shimmer": "shimmer-move 3s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        "spin-reverse": "spin-reverse 6s linear infinite",
        "float": "float 3s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "blink": "blink 1s step-end infinite",
        "fade-up": "fade-up 0.6s ease forwards",
      },
      keyframes: {
        "shimmer-move": {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        "spin-reverse": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(-360deg)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.5" },
          "50%": { transform: "scale(1.08)", opacity: "1" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 12px 2px rgba(99, 66, 245, 0.3)" },
          "50%": { boxShadow: "0 0 28px 8px rgba(99, 66, 245, 0.6)" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
