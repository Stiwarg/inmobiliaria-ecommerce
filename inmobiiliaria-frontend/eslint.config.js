import js from "@eslint/js"; // Reglas para JavaScript
import globals from "globals"; // Definiciones de variables globales
import reactHooks from "eslint-plugin-react-hooks"; // Asegurar buenas practicas con hooks de React
import reactRefresh from "eslint-plugin-react-refresh"; // Reglas para proyectos con Vite y React
import tseslint from "typescript-eslint"; // Soporte para TypeScript en ESLint
import { defineConfig, globalIgnores } from "eslint/config"; // Utilidades para configurar ESLint

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs["recommended-latest"],
      reactRefresh.configs.vite,
      "plugin:jsx-a11y/recommended",
      "prettier",
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
  },
]);
