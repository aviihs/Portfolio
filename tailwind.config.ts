import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand: Taskify slate/indigo palette, adapted for a dark UI.
        ink: "#0E1020",
        brand: { DEFAULT: "#7A7EA3", deep: "#585C83", dark: "#3E425F" },
        accent: "#AEB2E0",
        warn: "#DDB265",
        // Status colours (fg = readable on dark surfaces).
        success: { DEFAULT: "#3B8A5A", fg: "#7CCB9B" },
        info: { DEFAULT: "#3F74AD", fg: "#8DB6E3" },
        danger: { DEFAULT: "#C2483E", fg: "#EE8D85" },
      },
      boxShadow: {
        glow: "0 24px 80px rgba(122, 126, 163, 0.22)",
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
          color: "rgba(255,255,255,0.78)",
          fontSize: "1.05rem",
          lineHeight: "1.9",
        },
        ".blog-content h2": {
          color: "#fff",
          fontSize: "1.8rem",
          fontWeight: "800",
          marginTop: "2.8rem",
          marginBottom: "1rem",
        },
        ".blog-content h3": {
          color: "#fff",
          fontSize: "1.35rem",
          fontWeight: "750",
          marginTop: "2rem",
          marginBottom: "0.8rem",
        },
        ".blog-content p": {
          marginBottom: "1.35rem",
        },
        ".blog-content a": {
          color: "#AEB2E0",
          textDecoration: "none",
        },
        ".blog-content img": {
          width: "100%",
          height: "auto",
          borderRadius: "1rem",
          margin: "1.75rem 0",
        },
        ".blog-content blockquote": {
          borderLeft: "3px solid #7A7EA3",
          background: "rgba(122,126,163,0.12)",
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
          color: "#fff",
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
          color: "rgba(255,255,255,0.5)",
        },
        ".blog-content code": {
          fontFamily: "inherit",
          fontSize: "0.9em",
        },
        ".blog-content :not(pre) > code": {
          background: "rgba(255,255,255,0.08)",
          borderRadius: "0.4rem",
          padding: "0.15rem 0.4rem",
          color: "#DDB265",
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
          border: "1px solid rgba(255,255,255,0.12)",
          padding: "0.6rem 0.9rem",
          textAlign: "left",
        },
        ".blog-content th": { background: "rgba(255,255,255,0.06)", color: "#fff" },
        ".blog-content hr": {
          border: "0",
          borderTop: "1px solid rgba(255,255,255,0.12)",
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
