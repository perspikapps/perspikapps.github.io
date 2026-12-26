import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Replaces <!-- include name.html --> with src/partials/name.html
const partials = {
  name: "partials",
  transformIndexHtml: {
    order: "pre",
    handler: (html) =>
      html.replace(/<!-- include ([\w-]+\.html) -->/g, (_, file) =>
        readFileSync(new URL(`src/partials/${file}`, import.meta.url), "utf8"),
      ),
  },
};

export default defineConfig({
  appType: "mpa",
  plugins: [tailwindcss(), partials],
  server: { host: "::", port: 8080 },
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "404.html",
        "mentions-legales/index.html",
        "politique-cookies/index.html",
        "politique-de-confidentialite/index.html",
      ],
    },
  },
});
