import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          950: "#020204",
          900: "#0A0A0A",
          800: "#111827",
          700: "#1F2933",
          blue: "#0070FF",
          cyan: "#00D4FF",
          glow: "#00E4FF",
        },
        background: "color(var(--background) / <alpha-value>)",
        foreground: "color(var(--foreground) / <alpha-value>)",
        card: "color(var(--card) / <alpha-value>)",
        "card-foreground": "color(var(--card-foreground) / <alpha-value>)",
        popover: "color(var(--popover) / <alpha-value>)",
        "popover-foreground": "color(var(--popover-foreground) / <alpha-value>)",
        primary: "color(var(--primary) / <alpha-value>)",
        "primary-foreground": "color(var(--primary-foreground) / <alpha-value>)",
        secondary: "color(var(--secondary) / <alpha-value>)",
        "secondary-foreground": "color(var(--secondary-foreground) / <alpha-value>)",
        muted: "color(var(--muted) / <alpha-value>)",
        "muted-foreground": "color(var(--muted-foreground) / <alpha-value>)",
        accent: "color(var(--accent) / <alpha-value>)",
        "accent-foreground": "color(var(--accent-foreground) / <alpha-value>)",
        destructive: "color(var(--destructive) / <alpha-value>)",
        border: "color(var(--border) / <alpha-value>)",
        input: "color(var(--input) / <alpha-value>)",
        ring: "color(var(--ring) / <alpha-value>)",
        sidebar: "color(var(--sidebar) / <alpha-value>)",
        "sidebar-foreground": "color(var(--sidebar-foreground) / <alpha-value>)",
        "sidebar-primary": "color(var(--sidebar-primary) / <alpha-value>)",
        "sidebar-primary-foreground": "color(var(--sidebar-primary-foreground) / <alpha-value>)",
        "sidebar-accent": "color(var(--sidebar-accent) / <alpha-value>)",
        "sidebar-accent-foreground": "color(var(--sidebar-accent-foreground) / <alpha-value>)",
        "sidebar-border": "color(var(--sidebar-border) / <alpha-value>)",
        "sidebar-ring": "color(var(--sidebar-ring) / <alpha-value>)",
      },
      boxShadow: {
        glow: "0 0 30px rgba(0, 212, 255, 0.22)",
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top, rgba(0,212,255,0.22), transparent 35%), linear-gradient(180deg, rgba(10,10,10,0.97), rgba(15,23,42,0.96))",
        grid: "linear-gradient(135deg, rgba(0,112,255,0.14) 0%, rgba(0,212,255,0.08) 20%, transparent 50%)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
