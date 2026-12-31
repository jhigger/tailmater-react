import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, lazyPlugins } from "vite-plus";

import { findIconNames } from "./icon-names";

const lib = (path: string) =>
  fileURLToPath(new URL(`../../packages/lib/src/${path}`, import.meta.url));

/** Where the docs are served from. GitHub Pages puts them in a folder with the repository's name. */
const base = process.env.DOCS_BASE ?? "/";

export default defineConfig({
  base,
  define: {
    "import.meta.env.ICON_NAMES": JSON.stringify(
      findIconNames(fileURLToPath(new URL("src", import.meta.url))).join(","),
    ),
  },
  plugins: lazyPlugins(() => [
    tanstackStart({
      srcDirectory: "src",
      router: {
        routesDirectory: "routes",
      },
      // Static files, for hosts without a server.
      prerender: {
        enabled: true,
        // Finds all pages itself. Links would repeat them with the folder in front.
        crawlLinks: false,
        // "colors.html" instead of "colors/index.html", so that "/colors" needs no redirect.
        autoSubfolderIndex: false,
      },
      // A page without content that loads the one in the address bar. GitHub Pages serves this file
      // for addresses that do not exist, so that they show "Not Found" with the navigation.
      spa: {
        enabled: true,
        // Leads to `routes/$.tsx`, like every address that does not exist.
        maskPath: "/404",
        prerender: { outputPath: "/404" },
      },
    }),
    viteReact(),
    tailwindcss(),
    nitro({ baseURL: base }),
  ]),
  resolve: {
    // Use the library source, so docs update without rebuilding the package.
    alias: [
      { find: /^@tailmater\/react$/, replacement: lib("index.ts") },
      { find: /^@tailmater\/react\/chart$/, replacement: lib("chart.ts") },
      { find: /^@tailmater\/react\/highlight$/, replacement: lib("highlight.ts") },
      { find: /^@\//, replacement: lib("") },
    ],
  },
});
