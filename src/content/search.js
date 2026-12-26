import { articles } from "./articles";

// Full source of every article, downloaded only when someone starts searching
const sources = import.meta.glob("./articles/*.jsx", { query: "?raw", import: "default" });

const toText = (source) =>
  source
    .replace(/^import .*$/gm, " ")
    .replace(/\b(to|href|src|alt|className|key)=("[^"]*"|\{[^}]*\})/g, " ")
    .replace(/<\/?[A-Za-z0-9]*|\/>|\bexport\b|\bconst\b|\breturn\b|\bfunction\b|\bdefault\b/g, " ")
    .replace(/\b\w+[=:](?=\s*["'{[])/g, " ")
    .replace(/\{" "\}|[<>{}[\]"`]|=>/g, " ")
    .replace(/\s+/g, " ");

const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
// "usbc" finds "USB-C", "ce34878" finds "CE-34878"
const compact = (text) => text.replace(/[\s\-_.]/g, "");

let index;
export const loadIndex = () =>
  (index ??= Promise.all(
    articles.map(async (article) => {
      const source = await sources[`./articles/${article.slug}.jsx`]();
      const text = toText(source);
      const haystack = normalize(`${article.title} ${article.appliesTo?.join(" ")} ${text}`);
      return { article, haystack, packed: compact(haystack) };
    }),
  ));

// Every word of the query has to appear somewhere in the article
export const search = (entries, query) => {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return entries
    .filter(({ haystack, packed }) =>
      words.every(
        (word) => haystack.includes(word) || (compact(word).length > 2 && packed.includes(compact(word))),
      ),
    )
    .map(({ article }) => article);
};
