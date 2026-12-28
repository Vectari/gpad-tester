import styled from "styled-components";
import { Theme } from "../../styles/Theme";

export const Page = styled.div`
  width: 92%;
  max-width: ${({ $narrow }) => ($narrow ? "760px" : "1100px")};
  margin: 1.5rem 0 3rem;

  h1 {
    font-size: 1.9rem;
    margin-bottom: 0.6rem;
  }
`;

export const Breadcrumbs = styled.nav`
  margin-bottom: 1rem;
  font-size: 0.95rem;
  color: ${Theme.secondary};

  a {
    color: ${Theme.secondary};
    text-decoration: underline;
  }
`;

export const Filters = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;

  a {
    padding: 0.4rem 1rem;
    border: 1px solid #c9ccd1;
    border-radius: 2rem;
    color: ${Theme.interface};
  }

  a[aria-current="page"] {
    color: ${Theme.white};
    background: ${Theme.interface};
    border-color: ${Theme.interface};
  }
`;

export const Group = styled.section`
  margin-top: 2rem;

  h2 {
    font-size: 1.3rem;
    margin-bottom: 0.8rem;
  }
`;

export const Cards = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 0.8rem;

  li {
    display: flex;
  }

  a {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: 100%;
    padding: 1rem;
    border: 1px solid #e3e5e8;
    border-radius: 0.6rem;
    color: ${Theme.interface};
  }

  a:hover {
    border-color: ${Theme.interface};
  }

  h3 {
    font-size: 1.05rem;
  }

  p {
    font-size: 0.9rem;
    line-height: 1.4;
    color: ${Theme.secondary};
  }

  small {
    margin-top: auto;
    color: ${Theme.secondary};
  }
`;

export const Meta = styled.p`
  color: ${Theme.secondary};
  font-size: 0.95rem;
`;

export const Facts = styled.dl`
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.4rem 1.2rem;
  margin: 1.2rem 0;
  padding: 1rem;
  border: 1px solid #e3e5e8;
  border-radius: 0.6rem;
  background: #f7f8f9;

  dt {
    font-weight: 700;
  }
`;

export const Body = styled.div`
  font-size: 1.1rem;
  line-height: 1.7;

  p {
    margin: 0.8rem 0;
  }

  ol,
  ul {
    margin-left: 1.5rem;
  }

  ol li {
    list-style: decimal;
    margin: 0.4rem 0;
  }

  ul li {
    list-style: disc;
    margin: 0.4rem 0;
  }

  a {
    color: ${Theme.black};
    text-decoration: underline;
  }

  pre {
    padding: 0.7rem 1rem;
    margin: 0.5rem 0;
    overflow-x: auto;
    background: #f3f4f6;
    border-radius: 0.5rem;
    font-size: 0.9rem;
  }

  table {
    border-collapse: collapse;
    margin: 1rem 0;
  }

  th,
  td {
    border: 1px solid #d5d8dd;
    padding: 0.4rem 1rem;
    text-align: left;
  }
`;

export const TestBox = styled.aside`
  margin-top: 2.5rem;
  padding: 1rem;
  border-radius: 0.6rem;
  text-align: center;
  color: ${Theme.white};
  background: ${Theme.interface};

  a {
    color: ${Theme.white};
    font-weight: 700;
    text-decoration: underline;
  }
`;

export const Search = styled.input`
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin: 0 0 16px;
  padding: 10px 14px;
  font: inherit;
  border: 1px solid #ccc;
  border-radius: 8px;
`;
