import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Theme-aware tokens (values live in globals.css as RGB triplets).
        // `white` = foreground, `ink` = page background, so existing utilities flip with the theme.
        white: "rgb(var(--fg) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        brand: {
          DEFAULT: "rgb(var(--brand) / <alpha-value>)",
          deep: "#4F46E5",
          dark: "#3730A3",
        },
        accent: "rgb(var(--accent) / <alpha-value>)",
        pop: "rgb(var(--pop) / <alpha-value>)",
        warn: "rgb(var(--warn) / <alpha-value>)",
        success: { DEFAULT: "#3B8A5A", fg: "rgb(var(--success-fg) / <alpha-value>)" },
        info: { DEFAULT: "#3F74AD", fg: "rgb(var(--info-fg) / <alpha-value>)" },
        danger: { DEFAULT: "#C2483E", fg: "rgb(var(--danger-fg) / <alpha-value>)" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        glow: "0 24px 80px rgb(var(--brand) / 0.25)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease both",
        "soft-pulse": "softPulse 2.4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(18px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        softPulse: {
          "0%, 100%": {
            opacity: "0.55",
          },
          "50%": {
            opacity: "1",
          },
        },
        wave: {
          "0%, 60%, 100%": {
            transform: "rotate(0deg)",
          },
          "10%, 30%": {
            transform: "rotate(14deg)",
          },
          "20%": {
            transform: "rotate(-8deg)",
          },
          "40%": {
            transform: "rotate(-4deg)",
          },
          "50%": {
            transform: "rotate(10deg)",
          },
        },
      },
    },
  },
  plugins: [
    function ({ addComponents }) {
      addComponents({
        ".blog-content": {
          color: "rgb(var(--fg) / 0.78)",
          fontSize: "1.05rem",
          lineHeight: "1.9",
        },
        ".blog-content h2": {
          color: "rgb(var(--fg))",
          fontSize: "1.8rem",
          fontWeight: "800",
          marginTop: "2.8rem",
          marginBottom: "1rem",
        },
        ".blog-content h3": {
          color: "rgb(var(--fg))",
          fontSize: "1.35rem",
          fontWeight: "750",
          marginTop: "2rem",
          marginBottom: "0.8rem",
        },
        ".blog-content p": {
          marginBottom: "1.35rem",
        },
        ".blog-content a": {
          color: "rgb(var(--accent))",
          textDecoration: "none",
        },
        ".blog-content img": {
          width: "100%",
          height: "auto",
          borderRadius: "1rem",
          margin: "1.75rem 0",
        },
        ".blog-content blockquote": {
          borderLeft: "3px solid rgb(var(--brand))",
          background: "rgb(var(--brand) / 0.12)",
          borderRadius: "0 0.85rem 0.85rem 0",
          margin: "2rem 0",
          padding: "1rem 1.25rem",
        },
        ".blog-content pre": {
          overflowX: "auto",
          borderRadius: "1rem",
          background: "#0A0C18",
          padding: "1.1rem",
        },
        ".blog-content > *:first-child": { marginTop: "0" },
        ".blog-content h4": {
          color: "rgb(var(--fg))",
          fontSize: "1.15rem",
          fontWeight: "700",
          marginTop: "1.6rem",
          marginBottom: "0.6rem",
        },
        ".blog-content h2, .blog-content h3": { scrollMarginTop: "6rem" },
        ".blog-content a:hover": { textDecoration: "underline" },
        ".blog-content ul": {
          listStyle: "disc",
          paddingLeft: "1.5rem",
          marginBottom: "1.35rem",
        },
        ".blog-content ol": {
          listStyle: "decimal",
          paddingLeft: "1.5rem",
          marginBottom: "1.35rem",
        },
        ".blog-content li": { marginBottom: "0.4rem" },
        ".blog-content figure": { margin: "1.75rem 0" },
        ".blog-content figure img": { margin: "0" },
        ".blog-content figcaption": {
          marginTop: "0.6rem",
          textAlign: "center",
          fontSize: "0.85rem",
          color: "rgb(var(--fg) / 0.5)",
        },
        ".blog-content code": {
          fontFamily: "inherit",
          fontSize: "0.9em",
        },
        ".blog-content :not(pre) > code": {
          background: "rgb(var(--fg) / 0.08)",
          borderRadius: "0.4rem",
          padding: "0.15rem 0.4rem",
          color: "rgb(var(--warn))",
        },
        ".blog-content pre code": { background: "none", padding: "0" },
        ".blog-content pre.shiki": { margin: "1.75rem 0", fontSize: "0.9rem", lineHeight: "1.7" },
        ".blog-content table": {
          display: "block",
          width: "100%",
          overflowX: "auto",
          borderCollapse: "collapse",
          margin: "1.75rem 0",
        },
        ".blog-content th, .blog-content td": {
          border: "1px solid rgb(var(--fg) / 0.12)",
          padding: "0.6rem 0.9rem",
          textAlign: "left",
        },
        ".blog-content th": { background: "rgb(var(--fg) / 0.06)", color: "rgb(var(--fg))" },
        ".blog-content hr": {
          border: "0",
          borderTop: "1px solid rgb(var(--fg) / 0.12)",
          margin: "2.5rem 0",
        },
        ".blog-content iframe, .blog-content video": {
          width: "100%",
          aspectRatio: "16 / 9",
          height: "auto",
          border: "0",
          borderRadius: "1rem",
          margin: "1.75rem 0",
        },
      });
    },
  ],
};

export default config;
