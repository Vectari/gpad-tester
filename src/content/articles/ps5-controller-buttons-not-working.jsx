import { Section, Photos, Tester } from "../../components/Articles/blocks";
import photo3 from "../photos/ps5-pad-3.webp";
import photo4 from "../photos/ps5-pad-4.webp";

export const meta = {
  title: "PS5 Controller Buttons Not Working",
  seoTitle: "PS5 Controller Buttons Not Working? How to Fix Them",
  description:
    "Fix unresponsive or stiff DualSense buttons and L2/R2 triggers: clean the flex cable contacts, check the rubber pads and replace parts.",
  type: "repair",
  platforms: ["playstation"],
  appliesTo: ["DualSense (PS5)"],
  date: "2025-09-25",
  difficulty: "Moderate",
  parts: ["Button rubber pads (if damaged)", "Button flex cable (if cleaning does not help)"],
};

export default function Article() {
  return (
    <>
      <Section title="Problem">
        <ul>
          <li>Some or all buttons do not respond when pressed.</li>
          <li>Buttons feel stiff or require excessive force to activate.</li>
          <li>L2 or R2 triggers do not register movement across the full range of motion.</li>
        </ul>
      </Section>

      <Section title="Repair steps">
        <ol>
          <li>
            Clean the connectors on both the motherboard and the inner side of the button flex cable
            (see the first photo).
          </li>
          <li>
            Clean the top surface of the flex cable on the button side, including the contact points
            under the rubber pads.
          </li>
          <li>Inspect the button rubbers for mechanical damage and replace them if necessary.</li>
          <li>
            If cleaning does not help, replace the button flex cable with one matching your
            controller’s version.
          </li>
        </ol>
      </Section>

      <Section title="Testing">
        <p>
          Press every button in the <Tester />.
        </p>
      </Section>

      <Photos items={[photo3, photo4].map((photo) => [photo, "PS5 controller buttons fix"])} />
    </>
  );
}
