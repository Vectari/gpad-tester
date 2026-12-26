import styled from "styled-components";
import { Link } from "react-router-dom";
import { Theme } from "../../styles/Theme";
import x_series_full from "../../media/x_series_full.webp";
import x_series_open from "../../media/x_series_open.webp";
import ps5_full from "../../media/ps5_full.webp";
import ps5_mb from "../../media/ps5_mb.webp";
import { LatestArticles } from "../LatestArticles/LatestArticles";
import { Faq } from "../Faq/Faq";

export const StyledMainPageWrapper = styled.div`
  width: 90%;
  max-width: 1150px;
  margin: 0 auto;
  padding: 1rem;

  @media (min-width: 768px) {
    padding: 2rem;
  }
`;

export const StyledImgWrapper = styled.div`
  display: flex;
  margin: 0 auto;
  justify-content: center;

  @media (max-width: 1250px) {
    display: grid;
  }

  img {
    width: 90%;
    max-width: 450px;
    margin: 1rem 2rem;
    height: auto;
  }
`;

export const StyledMainPageInfo = styled.div`
  margin-bottom: 2rem;
  text-align: center;

  h1 {
    padding-bottom: 0.5rem;
    margin-bottom: 1rem;
    border-bottom: 1px solid ${Theme.secondary};
    /* background-color: ${Theme.primary}; */
    color: ${Theme.black};
    padding: 0.5rem;
    /* border-radius: 0.5rem; */
    margin-bottom: 1rem;

    /* &:hover {
      color: ${Theme.white};
      background-color: ${Theme.interface};
      transition: 0.5s;
    } */
  }

  .h2_styles {
    font-size: 1.5rem;
    font-weight: bold;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid ${Theme.secondary};
    color: ${Theme.black};
    padding: 0.5rem;
    margin-bottom: 1rem;
  }

  h2 {
    padding-bottom: 0.5rem;
    /* background-color: ${Theme.primary}; */
    border-bottom: 1px solid ${Theme.secondary};
    color: ${Theme.black};
    padding: 0.5rem;
    /* border-radius: 0.5rem; */
    margin-bottom: 1rem;

    /* &:hover {
      color: ${Theme.white};
      background-color: ${Theme.interface};
      transition: 0.5s;
    } */
  }

  article {
    margin-left: 1rem;
    font-size: 1.1rem;
    text-align: justify;
  }

  span {
    font-weight: bold;
    color: ${Theme.secondary};
  }

  .ps5_edge_guide {
    color: ${Theme.black};
    text-decoration: underline;
  }
`;

const Content = styled.div`
  max-width: 820px;
  margin: 0 auto;
  font-size: 1.1rem;
  line-height: 1.7;

  h2 {
    margin: 2.5rem 0 1rem;
    text-align: center;
  }

  h3 {
    margin: 1.5rem 0 0.5rem;
  }

  p {
    margin-bottom: 1rem;
  }

  ul,
  ol {
    margin: 0 0 1rem 1.5rem;
  }

  ul li {
    list-style: disc;
  }

  ol li {
    list-style: decimal;
  }

  a {
    color: ${Theme.black};
    text-decoration: underline;
  }
`;

export function MainPageInfo() {
  return (
    <StyledMainPageWrapper>
      <StyledMainPageInfo>
        <h1>
          Free Online Gamepad Tester – Test Your PS5, PS4, PS3, Xbox Controller
        </h1>
      </StyledMainPageInfo>

      <Content>
        <p>
          This gamepad tester shows what your controller is really sending to
          your computer. Connect a PS5, PS4, PS3, Xbox One, Xbox Series or
          generic PC gamepad, press any button and check it live in the browser.
          There is nothing to install.
        </p>

        <h2>How to Test Your Controller</h2>
        <ol>
          <li>
            Connect the controller with a USB cable or Bluetooth (on Linux use
            USB).
          </li>
          <li>Press any button so the browser can detect it.</li>
          <li>
            Press every button one by one, including L3 and R3, and watch the
            button history.
          </li>
          <li>Pull both triggers slowly. The value should rise smoothly.</li>
          <li>
            Release both sticks and check the axis values, then move each stick
            in a full circle.
          </li>
          <li>Run the vibration and microphone tests if you need them.</li>
        </ol>
        <p>
          A desktop computer or laptop gives the best results. Press{" "}
          <strong>H</strong> to clear the button history and <strong>V</strong>{" "}
          to toggle continuous vibration. PS5 vibration is not supported on
          Windows.
        </p>

        <h2>How I Diagnose a Controller in My Repair Shop</h2>
        <p>
          I have worked as a console repair technician for almost 10 years and
          have repaired hundreds, if not thousands, of controllers. I built this
          tester for my own work, because other testers always had something
          that got in my way. This is the order I follow, and you can use the
          same steps at home.
        </p>
        <h3>1. Start with the symptom</h3>
        <p>
          First I listen to what exactly goes wrong. Does the character walk on
          its own? Does one button fail only sometimes? A clear description
          tells you where to look.
        </p>
        <h3>2. Confirm it on the tester</h3>
        <p>
          Next I check whether the problem really is the analog stick or a
          button, and whether everything else works correctly. It is worth
          testing the whole controller, not only the part you suspect.
        </p>
        <h3>3. Find the cause</h3>
        <p>
          A button can stop working for a physical reason, such as a spilled
          drink, or an electrical one, such as a bad contact or a damaged button
          ribbon cable. The fix is different in each case.
        </p>
        <h3>4. Clean or replace</h3>
        <p>
          I open the controller and, depending on what I find, clean it or
          replace the faulty part.
        </p>
        <h3>5. Test twice</h3>
        <p>
          I test the repair before closing the controller and one last time
          after it is fully assembled.
        </p>

        <h2>Stick Drift Test: What the Numbers Mean</h2>
        <p>
          With the sticks released, the axis values should stay close to zero.
          The tester marks values up to 0.07 in green and values up to 0.15 in
          orange as a warning.
        </p>
        <p>
          I do not treat a resting value around 0.14 as a healthy stick. It is a
          warning sign: something is going on with that analog and problems can
          start at any time. Games also read the same value differently. In The
          Witcher 3, I have seen 0.15 already move the character, while another
          game had no problem with it.
        </p>
        <ul>
          <li>
            <strong>Small, steady offset:</strong> calibration may help,
            especially after a stick replacement.
          </li>
          <li>
            <strong>Jumping or wandering values:</strong> usually dirt or a worn
            sensor, so the stick needs cleaning or replacement.
          </li>
          <li>
            <strong>Stick cannot reach the full range:</strong> check the circle
            drawn while rotating it, then consider calibration or replacement.
          </li>
        </ul>
        <p>
          PS4, PS5 and DualSense Edge owners can try the{" "}
          <Link to="/calibration">online controller calibration tool</Link>.
          Calibration corrects the center and range, but it does not repair worn
          hardware.
        </p>

        <h2>Common Problems and Repair Guides</h2>
        <ul>
          <li>
            <Link to="/guides/Sony/PS5 Gamepad (DualSense)/PS5 Gamepad analog drift fix">
              PS5 controller stick drift fix
            </Link>
          </li>
          <li>
            <Link to="/guides/Sony/PS5 Gamepad (DualSense)/PS5 Gamepad analog replacement">
              PS5 analog stick replacement
            </Link>
          </li>
          <li>
            <Link to="/guides/Sony/PS5 Gamepad (DualSense)/PS5 Gamepad buttons not working">
              PS5 controller buttons not working
            </Link>
          </li>
          <li>
            <Link to="/guides/Sony/PS5 Gamepad (DualSense)/PS5 Gamepad (DualSense) USB-C Replacement">
              PS5 controller USB-C port replacement
            </Link>
          </li>
          <li>
            <Link to="/guides/Microsoft/Xbox Series Gamepad/Xbox Series Gamepad loud or sticky LT or RT buttons">
              Xbox Series loud or sticky triggers
            </Link>
          </li>
        </ul>
      </Content>

      <Faq />

      <StyledImgWrapper>
        <img
          src={x_series_full}
          width="450"
          height="314"
          loading="lazy"
          decoding="async"
          alt="Xbox Series X controller test – front view"
        />
        <img
          src={x_series_open}
          width="450"
          height="290"
          loading="lazy"
          decoding="async"
          alt="Xbox Series X controller inside – analogs and button modules"
        />
      </StyledImgWrapper>
      <StyledImgWrapper>
        <img
          src={ps5_full}
          width="450"
          height="307"
          loading="lazy"
          decoding="async"
          alt="PS5 DualSense controller test – front view"
        />
        <img
          src={ps5_mb}
          width="450"
          height="272"
          loading="lazy"
          decoding="async"
          alt="PS5 DualSense controller inside – analog module"
        />
      </StyledImgWrapper>

      <LatestArticles />
    </StyledMainPageWrapper>
  );
}
