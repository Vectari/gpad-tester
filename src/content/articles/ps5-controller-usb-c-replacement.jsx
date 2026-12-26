import { Link } from "react-router-dom";
import { Section, Photos, Testers } from "../../components/Articles/blocks";
import { USB_PS5_GAMEPAD } from "../../components/USBTester/USB_PS5_GAMEPAD";
import photo1 from "../photos/ps5-pad-1.webp";
import photo2 from "../photos/ps5-pad-2.webp";

export const meta = {
  title: "PS5 Controller USB-C Port Replacement",
  seoTitle: "PS5 Controller USB-C Port Replacement Guide",
  description:
    "DualSense not charging or disconnecting? Diagnose a damaged USB-C port, run a diode test and replace the port with hot air.",
  type: "repair",
  platforms: ["playstation"],
  appliesTo: ["DualSense (PS5)"],
  date: "2025-09-20",
  difficulty: "Advanced",
  tools: ["Hot air station", "Soldering iron", "Flux and solder", "Multimeter with diode mode"],
  parts: ["USB-C port"],
  warning: "Replacing a USB-C port requires experience and the right equipment!",
};

export default function Article() {
  return (
    <>
      <Section title="Problem">
        <ul>
          <li>Visible mechanical damage to the USB-C port or surrounding area.</li>
          <li>Charging or connection via USB depends on cable position or movement.</li>
        </ul>
      </Section>

      <Section title="Diagnostics">
        <ol>
          <li>Inspect the USB-C port for visible physical or mechanical damage.</li>
          <li>
            If connected to a PC, look for USB power or connection error messages in Windows — they
            can help identify a faulty port.
          </li>
          <li>
            Perform a <Link to="/guides/ps5-controller-usb-c-diode-test">diode test</Link> as shown
            below. Readings may vary slightly, but the key indicator is the correct position of the
            green, red, and white pins.
          </li>
        </ol>
        <Testers>
          <USB_PS5_GAMEPAD />
        </Testers>
      </Section>

      <Section title="Repair steps">
        <ol>
          <li>
            Use hot air at around 420°C with airflow level 2–3 and preheat the board to approximately
            160°C.
          </li>
          <li>Apply flux and a small amount of fresh solder to improve contact.</li>
          <li>Heat the area evenly – using a soldering iron can help loosen the port pins.</li>
          <li>Clean the solder pads thoroughly once the damaged port is removed.</li>
          <li>Position and solder the new USB-C port in place, ensuring all connections are solid.</li>
        </ol>
      </Section>

      <Section title="Testing">
        <ol>
          <li>Perform another diode test to confirm proper readings.</li>
          <li>Verify charging and data transfer by connecting the controller to a PC or console.</li>
        </ol>
      </Section>

      <Photos items={[photo1, photo2].map((photo) => [photo, "DualSense USB-C port replacement"])} />
    </>
  );
}
