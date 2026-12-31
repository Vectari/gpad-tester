import { Link } from "react-router-dom";
import { Section, Photos, Testers } from "../../components/Articles/blocks";
import { HDMI_XBOX_SERIES_X } from "../../components/HDMITester/HDMI_XBOX_SERIES_X";
import photo1 from "../photos/xbox-series-x-hdmi-1.webp";
import photo2 from "../photos/xbox-series-x-hdmi-2.webp";

export const meta = {
  title: "Xbox Series X HDMI Port Replacement",
  seoTitle: "Xbox Series X HDMI Port Replacement – No Signal Repair",
  description:
    "Damaged Xbox Series X HDMI port? See how to check it with a diode test and replace it with a preheater and hot air.",
  type: "repair",
  platforms: ["xbox"],
  appliesTo: ["Xbox Series X"],
  date: "2026-12-31",
  difficulty: "Advanced",
  tools: ["Hot air station", "Board preheater", "Soldering iron", "Flux and fresh solder", "Kapton tape", "HDMI diode tester and multimeter"],
  parts: ["HDMI port"],
  warning: "This repair requires experience – incorrect technique can damage the motherboard.",
};

export default function Article() {
  return (
    <>
      <p>
        A damaged <strong>HDMI port on the Xbox Series X</strong> can be replaced. The method is the
        same as on other consoles, with one extra difficulty: the pins near the outer edge of the
        board.
      </p>

      <Section title="Symptoms">
        <ul>
          <li>Visible mechanical damage to the port.</li>
          <li>The picture reacts to moving the HDMI cable or plug.</li>
        </ul>
      </Section>

      <Section title="Diagnostics">
        <p>
          Check the port with an HDMI tester and a multimeter in diode mode, and compare the result
          with the drawing below. Drawings for other consoles are in the{" "}
          <Link to="/guides/console-hdmi-diode-test">HDMI diode test</Link>.
        </p>
        <Testers>
          <HDMI_XBOX_SERIES_X />
        </Testers>
      </Section>

      <Section title="Repair steps">
        <ol>
          <li>Protect the components around the port with Kapton tape.</li>
          <li>Preheat the board from below to 150°C.</li>
          <li>Apply flux and add fresh solder to the joints.</li>
          <li>Heat from above with hot air at 420°C and help with the tip of a soldering iron.</li>
          <li>
            The pins near the outer edge of the board make removal harder. Keep heating patiently and
            do not force the port.
          </li>
          <li>Clean the pads.</li>
          <li>Tin the pins of the new port, so it takes solder more easily.</li>
          <li>Position and solder the new port.</li>
        </ol>
      </Section>

      <Section title="Testing">
        <p>Repeat the diode test, then connect the console to a TV and check picture and sound.</p>
      </Section>

      <Photos
        items={[
          [photo1, "Xbox Series X HDMI port replacement: old and new port on the preheater"],
          [photo2, "Xbox Series X board with the HDMI port removed and clean pads"],
        ]}
      />
    </>
  );
}
