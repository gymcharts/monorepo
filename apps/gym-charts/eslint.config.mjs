// ESLint centralizado desde packages/eslint-config
import { defineConfig } from "eslint/config";
import { config as reactInternal } from "@repo/eslint-config/react-internal";

export default defineConfig([
  ...reactInternal,
  {
    rules: {
      // Evitar warning por uso de EXPO_OS en cliente
      "turbo/no-undeclared-env-vars": "off",
    },
    ignores: ["dist/**"],
  },
]);
