import { Link } from "react-router-dom";
import { Section, Note } from "../../components/Articles/blocks";

export const meta = {
  title: "Gamepad Tester on Windows and Linux: What Works",
  seoTitle: "Gamepad Test on Linux vs Windows – What Works",
  description:
    "Which controller tests work on Windows and Linux: buttons, sticks, vibration, trigger rumble, PS5 adaptive triggers and calibration.",
  type: "article",
  platforms: ["playstation", "xbox"],
  appliesTo: ["Windows", "Linux"],
  date: "2026-12-28",
};

const ROWS = [
  ["Buttons, sticks, triggers, button history", "Yes", "Yes"],
  ["Xbox One and Series vibration", "Yes", "Yes"],
  ["Xbox trigger vibration, USB and Bluetooth", "Yes", "No"],
  ["Xbox Series Share button", "No", "Bluetooth only"],
  ["PS5 vibration, USB cable", "Yes", "Yes"],
  ["PS5 vibration, Bluetooth", "No", "Not confirmed"],
  ["PS3 controller, USB cable", "Needs extra drivers", "Yes, without vibration"],
  ["DualSense microphone recorder", "Yes", "Not confirmed"],
  ["Full PS5 / PS4 test (USB)", "Yes", "Not out of the box"],
  ["Analog stick calibration (USB)", "Yes", "Not out of the box"],
];

export default function Article() {
  return (
    <>
      <p>
        The same controller can behave differently on Windows and Linux. This table shows what you
        can expect from the tests on this site. I checked PS3, PS4, PS5, Xbox One and Xbox Series
        controllers in Google Chrome on Windows 11 and Linux Mint.
      </p>

      <Section title="Compatibility table">
        <table>
          <thead>
            <tr>
              <th>Function</th>
              <th>Windows</th>
              <th>Linux</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([name, windows, linux]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{windows}</td>
                <td>{linux}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <Note>
          If something works on one system and not on the other, it usually depends on how the
          system, its driver and the browser handle the controller, not on your controller or this
          app. Do not treat it as a hardware fault before checking on the other system.
        </Note>
      </Section>

      <Section title="Browser">
        <p>
          Use Chrome or Edge. The <Link to="/ps-controller-test">full PlayStation test</Link> and{" "}
          <Link to="/calibration">calibration</Link> need WebHID, which Firefox and Safari do not
          offer.
        </p>
      </Section>

      <Section title="Linux: allow access to a Sony controller">
        <p>
          If the full PlayStation test cannot open your controller, your user account probably has no
          access to it. Create a rule file:
        </p>
        <pre>
          <code>sudo nano /etc/udev/rules.d/70-sony-controllers.rules</code>
        </pre>
        <p>Paste this line and save:</p>
        <pre>
          <code>{`KERNEL=="hidraw*", ATTRS{idVendor}=="054c", MODE="0660", TAG+="uaccess"`}</code>
        </pre>
        <p>Reload the rules, then unplug the controller and plug it in again:</p>
        <pre>
          <code>sudo udevadm control --reload-rules && sudo udevadm trigger</code>
        </pre>
        <p>
          Browsers installed as Snap or Flatpak packages can have additional restrictions. If it
          still does not work, try the regular package of the browser.
        </p>
      </Section>

      <Section title="Other differences">
        <ul>
          <li>
            On Windows, an Xbox controller connected with a cable does not say which model it is,
            so you pick the drawing yourself. Linux tells Xbox One and Xbox Series apart.
          </li>
          <li>
            A PS3 controller is detected on Windows, but nothing responds without extra drivers. In
            my workshop I test these rare pads on Linux, also from a live USB stick. On the tester
            they are shown with the PS4 drawing.
          </li>
        </ul>
      </Section>

      <Section title="DualSense Edge and Xbox Elite">
        <p>
          For testing, the DualSense Edge behaves like the DualSense, and Xbox Elite controllers
          behave like the standard Xbox controllers of their generation. Their back buttons and
          paddles repeat standard buttons, so the tester lights up the button assigned to them.
        </p>
      </Section>
    </>
  );
}
