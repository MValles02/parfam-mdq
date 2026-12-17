import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import parfam from "./eslint-rules/no-literal-text.mjs";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // UI copy lives in src/lib/copy/es.ts; shadcn primitives are vendored.
    files: ["src/**/*.tsx"],
    ignores: ["src/components/ui/**"],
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
