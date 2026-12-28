import { lazy } from "react";

// Every file in ./articles is one article. The file name is its address:
// articles/my-article.jsx -> /guides/my-article
// Only the meta is loaded at start (see articleMeta in vite.config.js),
// the text of an article is downloaded when it is opened.
// The meta must hold plain values only: no imported variables.
const metas = import.meta.glob("./articles/*.jsx", { eager: true, query: "?meta", import: "meta" });
const bodies = import.meta.glob("./articles/*.jsx");

export const articles = Object.entries(metas)
  .map(([file, meta]) => ({
    slug: file.split("/").pop().replace(".jsx", ""),
    ...meta,
    Body: lazy(bodies[file]),
  }))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

export const TYPES = {
  repair: { label: "Repair guide", heading: "Repair guides" },
  diagnostics: { label: "Diagnostics", heading: "Diagnostics and tests" },
  article: { label: "Article", heading: "Articles" },
};

// A platform page shows up as soon as it has at least one article
const ALL_PLATFORMS = {
  playstation: "PlayStation",
  xbox: "Xbox",
  nintendo: "Nintendo",
  "steam-deck": "Steam Deck",
};

export const PLATFORMS = Object.fromEntries(
  Object.entries(ALL_PLATFORMS).filter(([key]) =>
    articles.some((article) => article.platforms.includes(key)),
  ),
);

export const findArticle = (slug) =>
  articles.find((article) => article.slug === slug);

export const articlePath = (slug) => `/guides/${slug}`;
