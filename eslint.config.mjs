import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Allow unused variables during development and programmatic builds
      "@typescript-eslint/no-unused-vars": "off",
      
      // Allow explicit any types for rapid prototyping
      "@typescript-eslint/no-explicit-any": "off",
      
      // Allow unescaped entities in React components
      "react/no-unescaped-entities": "off",
      
      // Make exhaustive deps a warning instead of error
      "react-hooks/exhaustive-deps": "warn",
      
      // Allow img elements instead of Next.js Image component during development
      "@next/next/no-img-element": "warn",
      
      // Allow console statements for debugging
      "no-console": "off"
    }
  }
];

export default eslintConfig;
