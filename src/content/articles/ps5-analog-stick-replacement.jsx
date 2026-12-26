import { Section, Photos, Tester } from "../../components/Articles/blocks";
import photo9 from "../photos/ps5-pad-9.webp";
import photo10 from "../photos/ps5-pad-10.webp";
import photo11 from "../photos/ps5-pad-11.webp";

export const meta = {
  title: "PS5 Controller Analog Stick Module Replacement",
  seoTitle: "PS5 Controller Analog Stick Replacement Guide",
  description:
    "How to replace a DualSense analog stick module: diagnostics, desoldering temperatures, soldering the new part and testing.",
  type: "repair",
  platforms: ["playstation"],
  appliesTo: ["DualSense (PS5)"],
  date: "2025-09-25",
  difficulty: "Advanced",
  tools: ["Hot air station", "Soldering iron", "Flux and solder"],
  parts: ["Analog stick module"],
  warning: "Replacing an analog stick requires experience and the right equipment!",
};

export default function Article() {
  return (
    <>
      <Section title="Problem">
        <ul>
          <li>One of the analog sticks moves automatically in a certain direction (drifting).</li>
          <li>The analog stick button (L3 or R3) does not register when pressed.</li>
        </ul>
      </Section>

      <Section title="Diagnostics">
        <p>
          During testing in the <Tester />, the analog movement path appears inaccurate or moves by
          itself without any input.
        </p>
      </Section>

      <Section title="Repair steps">
        <ol>
          <li>Apply flux and a small amount of fresh solder to the joints.</li>
          <li>
            Use hot air at around 350°C with airflow level 2–3 to desolder the damaged analog module.
          </li>
          <li>Heat the area evenly – you can assist with a soldering iron if needed.</li>
          <li>Clean the solder pads thoroughly after removing the old part.</li>
          <li>Align and solder the new analog stick in place, ensuring all pins are properly connected.</li>
        </ol>
      </Section>

      <Section title="Testing">
        <p>
          Check the stick and the L3/R3 button in the <Tester />.
        </p>
      </Section>

      <Photos
        items={[photo9, photo10, photo11].map((photo) => [photo, "PS5 controller analog stick replacement"])}
      />
    </>
  );
}
