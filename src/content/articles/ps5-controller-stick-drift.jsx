import { Section, Photos, Tester } from "../../components/Articles/blocks";
import photo5 from "../photos/ps5-pad-5.webp";
import photo6 from "../photos/ps5-pad-6.webp";
import photo7 from "../photos/ps5-pad-7.webp";
import photo8 from "../photos/ps5-pad-8.webp";

export const meta = {
  title: "PS5 Controller Stick Drift: Potentiometer Repair",
  seoTitle: "How to Fix PS5 Controller Stick Drift – Repair Guide",
  description:
    "Step-by-step DualSense stick drift repair: diagnose the problem, desolder the damaged potentiometer and test the result.",
  type: "repair",
  platforms: ["playstation"],
  appliesTo: ["DualSense (PS5)"],
  date: "2025-09-25",
  difficulty: "Advanced",
  tools: ["Hot air station", "Soldering iron", "Flux and solder"],
  parts: ["Analog stick potentiometer"],
  warning: "Replacing an analog stick requires experience and the right equipment!",
};

export default function Article() {
  return (
    <>
      <Section title="Problem">
        <ul>
          <li>One of the analog sticks moves automatically in a specific direction (drifting).</li>
        </ul>
      </Section>

      <Section title="Diagnostics">
        <p>
          During testing in the <Tester />, the analog movement path appears incorrect or moves by
          itself without any input.
        </p>
      </Section>

      <Section title="Repair steps">
        <ol>
          <li>
            Carefully bend back the damaged analog’s potentiometer to access the solder joints. (See
            the photos for reference.)
          </li>
          <li>Apply flux and a small amount of fresh solder to improve contact.</li>
          <li>
            Use hot air at around 350°C with airflow level 2–3 to desolder the damaged component.
          </li>
          <li>Heat the area evenly – a soldering iron may help during removal or cleanup.</li>
          <li>Clean the solder pads thoroughly once the part is removed.</li>
          <li>
            Position and solder the new analog potentiometer in place, ensuring all pins are properly
            aligned and connected.
          </li>
        </ol>
      </Section>

      <Section title="Testing">
        <p>
          Check the stick in the <Tester />.
        </p>
      </Section>

      <Photos
        items={[photo5, photo6, photo7, photo8].map((photo) => [photo, "PS5 controller analog drift fix"])}
      />
    </>
  );
}
