import { Link } from "react-router-dom";
import styled from "styled-components";
import { Card, Content, Note, Page, Warning } from "../FullTest/FullTest.styles";

// The calibration tool itself is a separate build in public/dualshock-tools
const Tool = styled.iframe`
  width: 100%;
  /* Matches the compact layout of the tool (style in dist/index.html) */
  height: 520px;
  border: 1px solid #e1e4e8;
  border-radius: 14px;
  background-color: #ffffff;

  @media (max-width: 800px) {
    height: 800px;
  }
`;

const Text = styled(Card)`
  h2 {
    font-size: 1.25rem;
  }

  ol,
  ul {
    padding-left: 1.4rem;
  }

  ol li {
    list-style: decimal;
  }

  ul li {
    list-style: disc;
  }
`;

export function Calibration() {
  return (
    <Page>
      <Content>
        <h1>PS5 &amp; PS4 Controller Stick Calibration</h1>
        <p>
          Set the stick center and range of a DualShock 4, DualSense or DualSense
          Edge in your browser. You need Windows, Google Chrome or Microsoft Edge
          and a <b>USB cable</b>. Nothing to install.
        </p>
        <Warning>
          Charge the controller first and keep its battery connected. If the
          battery dies during calibration, the controller can be damaged for
          good. Use the tool at your own risk.
        </Warning>

        <Tool src="/dualshock-tools/dist/index.html" title="WebHID Calibration" />

        <Text>
          <h2>How to calibrate the analog sticks</h2>
          <ol>
            <li>
              Connect the controller with a USB cable, press <b>Connect</b> and
              choose it from the list.
            </li>
            <li>
              Press <b>Calibrate stick center</b> and follow the four steps: move
              both sticks into a corner and release them. Once it is running, do
              not close the page or unplug the controller.
            </li>
            <li>
              Press <b>Calibrate stick range</b>, rotate both sticks slowly over
              the whole range and press <b>Done</b>.
            </li>
            <li>
              Check the result with <b>Check circularity</b> or in the{" "}
              <Link to="/">gamepad tester</Link>.
            </li>
            <li>
              If the sticks behave as they should, press{" "}
              <b>Save changes permanently</b>.
            </li>
          </ol>
        </Text>

        <Text>
          <h2>DualSense Edge</h2>
          <p>
            Calibration of DualSense Edge stick modules is experimental. They
            cannot be calibrated by software alone: storing a calibration in the
            memory of a module needs a hardware modification, which is only for
            advanced users. The tool explains it when you connect an Edge.
          </p>
          <p>
            <Link to="/guides/dualsense-edge-stick-replacement">
              Guide: DualSense Edge stick replacement
            </Link>
          </p>
        </Text>

        <Text>
          <h2>What calibration can and cannot fix</h2>
          <p>
            Calibration tells the controller where the center of a stick is and
            how far it travels. It helps when:
          </p>
          <ul>
            <li>a new stick does not rest in the center,</li>
            <li>a stick does not reach the full range in some direction,</li>
            <li>the movement does not draw a round circle.</li>
          </ul>
          <p>
            It does not repair a worn or dirty stick. If the drift comes back or
            the value jumps while you do not touch the stick, the module needs
            cleaning or replacement.
          </p>
          <ul>
            <li>
              <Link to="/guides/ps5-controller-stick-drift">
                PS5 controller stick drift
              </Link>
            </li>
            <li>
              <Link to="/guides/ps5-analog-stick-replacement">
                PS5 analog stick replacement
              </Link>
            </li>
          </ul>
        </Text>

        <Text>
          <h2>Hall Effect and TMR sticks</h2>
          <p>
            Hall Effect and TMR (tunnel magneto-resistance) sticks sense movement
            with magnets instead of the contacts of a potentiometer, so they wear
            much less and are far less prone to drift. After installing them,
            calibrate the center and the range, because a new module rarely
            matches the previous one exactly.
          </p>
        </Text>

        <Text>
          <h2>Test the rest of the controller</h2>
          <p>
            The <Link to="/ps-controller-test">full PS5 and PS4 test</Link>{" "}
            checks buttons, touchpad, motion sensors, vibration, lights and more.
          </p>
          <Note>
            Calibration on Linux does not work out of the box, see{" "}
            <Link to="/guides/gamepad-tester-windows-vs-linux">
              Windows vs Linux
            </Link>
            . The tool is based on{" "}
            <a
              href="https://github.com/dualshock-tools/dualshock-tools.github.io"
              target="_blank"
              rel="noreferrer"
            >
              dualshock-tools
            </a>{" "}
            (
            <a href="/third-party-licenses.txt" target="_blank" rel="noreferrer">
              MIT License
            </a>{" "}
            © 2024 the_al).
          </Note>
        </Text>
      </Content>
    </Page>
  );
}
