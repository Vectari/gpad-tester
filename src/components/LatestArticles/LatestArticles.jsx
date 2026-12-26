import { Link } from "react-router-dom";
import styled from "styled-components";
import { articles, articlePath } from "../../content/articles";

const LatestArticlesWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 2rem 0 3rem 0;
  width: 100%;

  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    text-align: center;
  }

  .table-scroll {
    width: 90%;
    max-width: 900px;
    max-height: 360px;
    overflow-y: auto;
    overflow-x: auto;
    border: 1px solid #ececec;
    border-radius: 8px;
    background: #fff;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    min-width: 400px;
  }

  thead th {
    position: sticky;
    top: 0;
    background: #fafafa;
    z-index: 1;
    padding: 0.75rem;
    text-align: left;
    font-weight: 600;
    border-bottom: 1px solid #e6e6e6;
  }

  th,
  td {
    padding: 0.75rem;
    border-bottom: 1px solid #eee;
    font-size: 0.95rem;
    text-align: left;
    white-space: nowrap;
  }

  a {
    text-decoration: none;
    color: black;

    &:hover {
      text-decoration: underline;
    }
  }

  tbody tr:hover {
    background: #fafafa;
  }

  /* MOBILE */
  @media (max-width: 765px) {
    .table-scroll {
      width: 100%;
      max-height: 60vh;
    }

    table {
      font-size: 0.85rem;
    }

    th,
    td {
      padding: 0.5rem;
    }
  }

  .pinned {
    border-bottom: 3px solid black;
  }

  .text {
    &::after {
      content: "✪";
      margin-left: 0.4rem;
      font-size: 1.1rem;
    }
  }
`;

// Pinned articles first, then newest first. The list fills itself.
const rows = [...articles].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));

export function LatestArticles() {
  return (
    <LatestArticlesWrapper>
      <h2>Latest Articles and Guides</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Article / Guide</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ slug, date, title, pinned }) => (
              <tr key={slug} className={pinned ? "pinned" : undefined}>
                <td className={pinned ? "pinned text" : undefined}>{date}</td>
                <td className={pinned ? "pinned" : undefined}>
                  <Link to={articlePath(slug)}>{title}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </LatestArticlesWrapper>
  );
}
