import { readdirSync, readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Removes the AdSense script on the dev server only (npm run dev),
// so working on the site never creates ad impressions
const noAdsInDev = () => ({
  name: "no-ads-in-dev",
  apply: "serve",
  transformIndexHtml: (html) =>
    html.replace(/<script[^>]*adsbygoogle[^>]*>\s*<\/script>/, ""),
});

// Writes sitemap.xml during the build from the files in src/content/articles
const sitemap = () => ({
  name: "sitemap",
  apply: "build",
  generateBundle() {
    const folder = new URL("./src/content/articles/", import.meta.url);
    const platforms = new Set();
    const articles = readdirSync(folder)
      .filter((file) => file.endsWith(".jsx"))
      .map((file) => {
        const text = readFileSync(new URL(file, folder), "utf8");
        const list = text.match(/platforms: \[([^\]]*)\]/)?.[1] || "";
        for (const [, name] of list.matchAll(/"([^"]+)"/g)) platforms.add(name);
        const date =
          text.match(/^\s*updated: "([\d-]+)"/m)?.[1] ||
          text.match(/^\s*date: "([\d-]+)"/m)?.[1];
        return [`/guides/${file.replace(".jsx", "")}`, date];
      });
    const pages = [
      ["/"],
      ["/calibration"],
      ["/ps-controller-test"],
      ["/about"],
      ["/guides"],
      ...[...platforms].map((name) => [`/guides/${name}`]),
      ...articles,
    ];
    const urls = pages.map(([path, date]) => {
      const lastmod = date ? `<lastmod>${date}</lastmod>` : "";
      return `  <url><loc>https://gpadtester.com${path}</loc>${lastmod}</url>`;
    });
    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    noAdsInDev(),
    sitemap(),
    react({
      babel: {
        plugins: ["babel-plugin-styled-components"],
      },
    }),
  ],
});
