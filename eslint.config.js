import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";

export default tseslint.config(
  { ignores: [
    "dist/**", "node_modules/**", ".reference/**", "coverage/**", "playwright-report/**", "test-results/**",
    // Nested Git checkouts have their own ESLint configs and TypeScript roots.
    ".claude/worktrees/**", ".worktrees/**",
  ] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.worker,
        chrome: "readonly",
      },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
);
