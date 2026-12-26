import { Link } from "react-router-dom";
import { articlePath } from "../../content/articles";
import { Cards } from "./styles";

export const ArticleCards = ({ list }) => (
  <Cards>
    {list.map((article) => (
      <li key={article.slug}>
        <Link to={articlePath(article.slug)}>
          <h3>{article.title}</h3>
          <p>{article.description}</p>
          <small>
            {[article.appliesTo?.join(", "), article.difficulty].filter(Boolean).join(" · ")}
          </small>
        </Link>
      </li>
    ))}
  </Cards>
);
