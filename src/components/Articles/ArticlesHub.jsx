import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { articles, PLATFORMS, TYPES } from "../../content/articles";
import { loadIndex, search } from "../../content/search";
import { ArticleCards } from "./ArticleCards";
import { Page, Search, Filters, Group } from "./styles";

// /guides and /guides/playstation, /guides/xbox...
export function ArticlesHub({ platform }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(null);
  const searching = query.trim().length > 1;

  useEffect(() => {
    if (searching && !index) loadIndex().then(setIndex);
  }, [searching, index]);

  const found = searching && index ? search(index, query) : articles;
  const list = platform ? found.filter((article) => article.platforms.includes(platform)) : found;

  return (
    <Page>
      <h1>
        {platform ? `${PLATFORMS[platform]} Repair Guides` : "Controller and Console Repair Guides"}
      </h1>
      <p>Repair guides and diode test readings from my own work in a console repair shop.</p>

      <Search
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search: TMR, HDMI, USB-C, error code..."
        aria-label="Search guides and articles"
      />

      <Filters aria-label="Platform">
        <Link to="/guides" aria-current={platform ? undefined : "page"}>
          All
        </Link>
        {Object.entries(PLATFORMS).map(([key, name]) => (
          <Link key={key} to={`/guides/${key}`} aria-current={platform === key ? "page" : undefined}>
            {name}
          </Link>
        ))}
      </Filters>

      {list.length === 0 && <p role="status">Nothing found. Try a shorter word or another filter.</p>}

      {Object.entries(TYPES).map(([type, { heading }]) => {
        const group = list.filter((article) => article.type === type);
        return group.length ? (
          <Group key={type}>
            <h2>{heading}</h2>
            <ArticleCards list={group} />
          </Group>
        ) : null;
      })}
    </Page>
  );
}
