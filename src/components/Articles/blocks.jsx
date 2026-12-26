// Building blocks used inside articles
import { Link } from "react-router-dom";
import styled from "styled-components";
import { Theme } from "../../styles/Theme";

const StyledSection = styled.section`
  margin-top: 2rem;

  h2 {
    font-size: 1.4rem;
    margin-bottom: 0.8rem;
    padding-bottom: 0.3rem;
    border-bottom: 1px solid #e3e5e8;
  }
`;

export const Section = ({ title, children }) => (
  <StyledSection>
    <h2>{title}</h2>
    {children}
  </StyledSection>
);

export const Note = styled.p`
  padding: 0.8rem 1rem;
  border-left: 4px solid ${Theme.disconnected};
  border-radius: 0.3rem;
  background: #fbf1f1;
`;

export const Testers = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  margin: 1.5rem 0;
`;

const StyledPhotos = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
  align-items: start;

  img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 0.5rem;
  }
`;

// items: [[photo, description], [photo, description, id]]
export const Photos = ({ items }) => (
  <Section title="Photos">
    <StyledPhotos>
      {items.map(([src, alt, id]) => (
        <a key={src} id={id} href={src} target="_blank" rel="noopener noreferrer">
          <img src={src} alt={alt} loading="lazy" />
        </a>
      ))}
    </StyledPhotos>
  </Section>
);

export const Tester = ({ children = "gamepad tester" }) => <Link to="/">{children}</Link>;
