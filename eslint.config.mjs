import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Disable stylistic rules that conflict with Prettier (formatting is Prettier's job).
  prettier,
  // Project-specific rules layered on top of eslint-config-next.
  {
    rules: {
      // Catch accidental console noise; allow warn/error for genuine signals.
      "no-console": ["warn", { allow: ["warn", "error"] }],
      // Prefer `import type` for type-only imports.
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
    },
  },
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Project additions:
    "node_modules/**",
    "public/**",
    "coverage/**",
    "dist/**",
    "**/*.tsbuildinfo",
  ]),
]);

export default eslintConfig;
