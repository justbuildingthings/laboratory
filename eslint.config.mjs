import js from "@eslint/js";
import tseslint from "typescript-eslint";

const config = [
  { ignores: [".next/**", "node_modules/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
];

export default config;
