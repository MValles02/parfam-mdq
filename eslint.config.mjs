import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import parfam from "./eslint-rules/no-literal-text.mjs";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Storefront UI copy lives in src/lib/copy/es.ts.
    files: [
      "src/app/(store)/**/*.tsx",
      "src/components/store/**/*.tsx",
      "src/app/icon.tsx",
      "src/app/not-found.tsx",
    ],
    plugins: { parfam },
    rules: { "parfam/no-literal-text": "error" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
