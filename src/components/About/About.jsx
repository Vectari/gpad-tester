import styled from "styled-components";
import { Theme } from "../../styles/Theme";

const StyledSendMail = styled.a`
  font-size: 1rem;
  color: ${Theme.interface};
  background-color: ${Theme.white};
  border: 2px solid ${Theme.interface};
  padding: 0.8rem;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  margin: 1rem auto;
  max-width: 350px;
  transition: 0.5s;

  &:hover {
    background-color: ${Theme.interface};
    color: ${Theme.white};
  }
`;

const StyledCredits = styled.p`
  max-width: 600px;
  margin: 0 auto;
  padding: 0 16px;
  font-size: 0.8rem;
  line-height: 1.6;
  text-align: center;
  color: ${Theme.secondary};

  a {
    color: inherit;
    text-decoration: underline;
  }
`;

export function About() {
  return (
    <>
      <br />
      <h2>GamePad Tester created by Vectari</h2>
      <br />
      <h3>Any suggestions? Let me know. Thanks!</h3>
      <StyledSendMail href="mailto:gpadtester.info@gmail.com">
        Send an email
      </StyledSendMail>
      <p>gpadtester.info@gmail.com</p>
      <br />
      <StyledCredits>
        Icons:{" "}
        <a href="https://fontawesome.com" target="_blank" rel="noreferrer">
          Font Awesome
        </a>{" "}
        (
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noreferrer"
        >
          CC BY 4.0
        </a>
        ), Grommet Icons and Remix Icon (Apache 2.0).
        <br />
        PlayStation and Xbox are trademarks of their respective owners.
        GPadTester.com is not affiliated with Sony or Microsoft.
      </StyledCredits>
      <br />
    </>
  );
}
