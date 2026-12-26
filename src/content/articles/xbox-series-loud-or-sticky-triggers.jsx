import { Section, Photos, Tester } from "../../components/Articles/blocks";
import photo from "../photos/xbox-series-trigger.webp";

export const meta = {
  title: "Xbox Series Controller Loud or Sticky Triggers",
  seoTitle: "Xbox Series Controller Loud or Sticky Triggers – Fix",
  description:
    "Quiet noisy LT and RT triggers or stop them sticking: clean the old rubber pads and fit new ones.",
  type: "repair",
  platforms: ["xbox"],
  appliesTo: ["Xbox Series X|S controller"],
  date: "2025-10-01",
  difficulty: "Moderate",
  tools: ["Isopropyl alcohol"],
  parts: ["Trigger rubber pads"],
};

export default function Article() {
  return (
    <>
      <Section title="Problem">
        <ul>
          <li>The LT or RT trigger makes a loud “plastic against plastic” noise when pressed.</li>
          <li>The LT or RT trigger sticks, feels sluggish, or returns slowly after pressing.</li>
        </ul>
      </Section>

      <Section title="Repair steps">
        <ol>
          <li>Remove the rear housing cover to access the trigger mechanism.</li>
          <li>Clean the old rubber pad (see photo) and wipe the surface with isopropyl alcohol.</li>
          <li>
            Attach new rubber pads. Replacement parts can be purchased on AliExpress or other
            electronic component stores.
          </li>
        </ol>
      </Section>

      <Section title="Testing">
        <p>
          Pull both triggers in the <Tester />.
        </p>
      </Section>

      <Photos items={[[photo, "Xbox Series controller loud LT and RT triggers"]]} />
    </>
  );
}
