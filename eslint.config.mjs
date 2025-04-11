import { defineConfig, globalIgnores } from "eslint/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default defineConfig([globalIgnores(["**/*.js", "**/*.jsx"]), {
    extends: compat.extends("next", "next/core-web-vitals"),

    rules: {
        "@next/next/no-img-element": "off",
        "react/jsx-props-no-spreading": "off",
        "react/require-default-props": "off",
        "jsx-a11y/media-has-caption": "off",
        "@next/next/no-sync-scripts": "off",
    },
}, {
    files: ["**/*.jsx,*.tsx,*.js,*.ts"],
}]);