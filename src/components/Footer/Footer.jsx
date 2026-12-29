import styled from "styled-components";

const StyledFooter = styled.footer`
  width: 100%;
  padding: 16px;
  font-size: 0.8rem;
  text-align: center;
  color: #5b616b;
  border-top: 1px solid #e1e4e8;
`;

// The version is set by vite.config.js from the last commit
export function Footer() {
  return <StyledFooter>GPadTester.com · Version {__APP_VERSION__}</StyledFooter>;
}
