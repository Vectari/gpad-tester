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

const StyledCredits = styled.section`
  max-width: 600px;
  margin: 2rem auto 0;
  padding: 0 16px;
  font-size: 0.85rem;
  line-height: 1.6;
  color: ${Theme.secondary};

  h3 {
    color: ${Theme.interface};
    margin-bottom: 0.5rem;
    text-align: center;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    margin-bottom: 0.4rem;
  }

  p {
    margin-top: 1rem;
    text-align: center;
  }

  a {
    color: inherit;
    text-decoration: underline;
  }
`;

const Link = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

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
        <h3>Credits</h3>
        <ul>
          <li>
            Calibration and hardware test:{" "}
            <Link href="https://github.com/dualshock-tools/dualshock-tools.github.io">
              dualshock-tools
            </Link>{" "}
            by the_al and Mathias Malmqvist (MIT). The project also thanks Battle
            Beaver Customs, romek77 and{" "}
            <Link href="https://github.com/daidr/dualsense-tester">daidr</Link>.
          </li>
          <li>
            DualSense Edge module calibration notes:{" "}
            <Link href="https://github.com/lewy20041/Dualsense_Edge_Modules_Callibration">
              lewy20041
            </Link>
            .
          </li>
          <li>
            Controller drawings:{" "}
            <Link href="https://gidedin.itch.io/gamepad-line-art-pack">
              Gamepad Line Art Pack
            </Link>{" "}
            by gidedin (CC0).
          </li>
          <li>
            Icons:{" "}
            <Link href="https://fontawesome.com">Font Awesome</Link> (
            <Link href="https://creativecommons.org/licenses/by/4.0/">
              CC BY 4.0
            </Link>
            ), Grommet Icons and Remix Icon (Apache 2.0).
          </li>
          <li>
            Built with React, React Router, styled-components, React Icons,
            Bootstrap, jQuery and the Roboto font.
          </li>
        </ul>
        <p>
          <a href="/third-party-licenses.txt" target="_blank" rel="noreferrer">
            Full license texts
          </a>
        </p>
        <p>
          PlayStation, Xbox and Nintendo Switch are trademarks of their
          respective owners. GPadTester.com is not affiliated with Sony,
          Microsoft or Nintendo.
        </p>
      </StyledCredits>
      <br />
    </>
  );
}
