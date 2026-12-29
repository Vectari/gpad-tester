import { execFileSync } from "node:child_process";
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

// "article.jsx?meta" gives only the meta of an article. Titles and lists use it,
// so the text of an article is downloaded only when someone opens it
const articleMeta = () => ({
  name: "article-meta",
  enforce: "pre",
  load(id) {
    const [file, query] = id.split("?");
    if (query !== "meta") return;
    const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    const meta = text.match(/^export const meta = (\{[\s\S]*?^\});/m);
    if (!meta) this.error(`No "export const meta" found in ${file}`);
    return `export const meta = ${meta[1]};`;
  },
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

// Date and number of the last commit, shown in the footer. On your own computer
// "+" means that some files are changed and not committed yet
const appVersion = () => {
  try {
    const git = (...args) => execFileSync("git", args).toString().trim();
    const version = git("log", "-1", "--format=%cs (%h)");
    const changed = !process.env.NETLIFY && git("status", "--porcelain") !== "";
    return changed ? `${version} +` : version;
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
};

// https://vitejs.dev/config/
export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(appVersion()) },
  plugins: [
    noAdsInDev(),
    articleMeta(),
    sitemap(),
    react({
      babel: {
        plugins: ["babel-plugin-styled-components"],
      },
    }),
  ],
});
