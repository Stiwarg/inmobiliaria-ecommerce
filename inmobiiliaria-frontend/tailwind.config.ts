import type { Config } from "tailwindcss";
import { themeExtensions } from "./src/styles/index";

const config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./index.html"],
  theme: {
    /*extend: {
      colors: {
        primary: "#1E40AF",
        "background-light": "#FFFFFF",
        "background-dark": "#0D1117",
        "surface-light": "#F9FAFB",
        "surface-dark": "#161B22",
        "muted-light": "#6B7280",
        "muted-dark": "#9CA3AF",
        "contrast-light": "#111827",
        "contrast-dark": "#F9FAFB",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
        body: ["Poppins", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        full: "9999px",
      },
    },*/
  },
  plugins: [],
} satisfies Config;

export default config;
