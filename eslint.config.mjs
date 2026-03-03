import { defineConfig, globalIgnores } from "eslint/config";
import next from "eslint-config-next";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig([globalIgnores(["**/*.js", "**/*.jsx"]), {
    extends: [...next, ...nextCoreWebVitals],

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