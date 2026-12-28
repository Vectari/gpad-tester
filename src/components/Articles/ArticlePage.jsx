import { Suspense } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { articles, articlePath, findArticle, PLATFORMS, TYPES } from "../../content/articles";
import { findOldUrl } from "../../content/oldUrls";
import { ArticlesHub } from "./ArticlesHub";
import { ArticleCards } from "./ArticleCards";
import { Note } from "./blocks";
import { Page, Breadcrumbs, Meta, Facts, Body, TestBox, Group } from "./styles";

const SITE = "https://gpadtester.com";

// Tells Google what the article is and where it sits
const structuredData = (article, platform) =>
  JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.date,
      dateModified: article.updated || article.date,
      author: { "@type": "Person", name: "Vectari" },
      mainEntityOfPage: SITE + articlePath(article.slug),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        ["Guides", "/guides"],
        [PLATFORMS[platform], `/guides/${platform}`],
        [article.title, articlePath(article.slug)],
      ].map(([name, path], index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: SITE + path,
      })),
    },
  ]);

function NotFound() {
  return (
    <Page $narrow>
      <h1>Page not found</h1>
      <p>
        See all <Link to="/guides">repair guides</Link>.
      </p>
    </Page>
  );
}

// Old three-level addresses, for example /guides/Sony/...
export function OldGuideUrl() {
  const { pathname } = useLocation();
  const target = findOldUrl(pathname);
  return target ? <Navigate to={target} replace /> : <NotFound />;
}

export function ArticlePage() {
  const { slug } = useParams();

  if (PLATFORMS[slug]) return <ArticlesHub platform={slug} />;

  const article = findArticle(slug);
  if (!article) return <OldGuideUrl />;

  const platform = article.platforms[0];
  // Same device first, then the rest of the platform
  const shared = (other) => other.appliesTo.filter((d) => article.appliesTo.includes(d)).length;
  const related = articles
    .filter((other) => other.slug !== article.slug)
    .filter((other) => other.platforms.some((p) => article.platforms.includes(p)))
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, 4);
  const facts = [
    ["Applies to", article.appliesTo],
    ["Difficulty", article.difficulty && [article.difficulty]],
    ["Tools", article.tools],
    ["Parts", article.parts],
  ].filter(([, values]) => values?.length);

  return (
    <Page $narrow>
      <Breadcrumbs aria-label="Breadcrumb">
        <Link to="/guides">Guides</Link> › <Link to={`/guides/${platform}`}>{PLATFORMS[platform]}</Link>
      </Breadcrumbs>

      <article>
        <h1>{article.title}</h1>
        <Meta>
          {TYPES[article.type].label} · {article.updated ? "Updated" : "Published"}{" "}
          {article.updated || article.date}
        </Meta>

        <Facts>
          {facts.map(([label, values]) => [
            <dt key={`${label}-t`}>{label}</dt>,
            <dd key={`${label}-d`}>{values.join(", ")}</dd>,
          ])}
        </Facts>

        {article.warning ? <Note>{article.warning}</Note> : null}

        <Body>
          {/* The empty box keeps the rest of the page from jumping */}
          <Suspense key={article.slug} fallback={<div style={{ minHeight: "100vh" }} />}>
            <article.Body />
          </Suspense>
        </Body>
      </article>

      {article.tester === false ? null : (
        <TestBox>
          Check your controller in the free <Link to="/">online gamepad tester</Link>.
        </TestBox>
      )}

      {related.length ? (
        <Group>
          <h2>Related</h2>
          <ArticleCards list={related} />
        </Group>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData(article, platform) }}
      />
    </Page>
  );
}
