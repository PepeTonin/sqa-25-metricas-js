import js from "@eslint/js";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";

export default [
  {
    ignores: ["dist/*"],
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: "module",
    },
    rules: js.configs.recommended.rules,
  },
  {
    files: ["src/**/*.ts", "src/__tests__/**/*.ts"],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2020,
      sourceType: "module",
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      // Métricas de complexidade
      complexity: ["error", 6],
      "max-lines-per-function": ["warn", 50],
      "max-params": ["warn", 4],
      "max-depth": ["warn", 4],
      "max-lines": ["warn", 300],
      "max-statements": ["warn", 20],

      // Qualidade de código
      "@typescript-eslint/no-explicit-any": "off",
      "prefer-const": "error",
      "no-var": "error",
      "no-unused-vars": "warn",
      "no-console": "warn",

      // Boas práticas
      eqeqeq: ["error", "always"],
      curly: ["error", "all"],
      "no-eval": "error",
      "no-implied-eval": "error",
      "no-new-func": "error",
    },
  },
];
