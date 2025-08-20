import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const isPreview = process.env.VERCEL_ENV === "preview" || process.env.NEXT_PREVIEW === "1";

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Environment-aware rules: strict in prod, relaxed in preview
      "@typescript-eslint/no-unused-vars": isPreview ? "off" : ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": isPreview ? "off" : "warn",
      "react/no-unescaped-entities": isPreview ? "off" : "warn",
      "react-hooks/exhaustive-deps": isPreview ? "warn" : "error",
      "@next/next/no-img-element": isPreview ? "warn" : "error",
      "no-console": isPreview ? "off" : ["warn", { allow: ["warn", "error"] }],
    }
  }
];

export default eslintConfig;
