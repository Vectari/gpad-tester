import { Section, Photos, Note } from "../../components/Articles/blocks";
import photo from "../photos/ps-portal-analog-replacement.webp";

export const meta = {
  title: "PS Portal Analog Stick Replacement",
  seoTitle: "PS Portal Stick Drift – Analog Replacement Without Soldering",
  description:
    "Fix PS Portal stick drift: the analog modules need no soldering. A screwdriver, some care and a good replacement part are enough.",
  type: "repair",
  platforms: ["playstation"],
  appliesTo: ["PS Portal"],
  date: "2026-12-27",
  difficulty: "Easy",
  tools: ["Screwdriver"],
  parts: ["PS Portal analog stick module"],
  tester: false,
};

export default function Article() {
  return (
    <>
      <p>
        Stick drift on the PS Portal is much easier to fix than on most controllers. The analog
        sticks are not soldered, so you open the device, swap the module and close it again.
      </p>

      <Section title="Symptoms">
        <ul>
          <li>Your character walks on its own.</li>
          <li>The camera rotates without you touching the stick.</li>
        </ul>
      </Section>

      <Section title="Check the replacement part">
        <Note>
          Many sticks sold as compatible are physically slightly smaller than the original. Choose a
          good quality part.
        </Note>
        <p>
          If only one of the two screws lines up with a slightly smaller module, the stick will still
          hold and work with that single screw. A part that fits properly is the better choice.
        </p>
      </Section>

      <Section title="Repair steps">
        <ol>
          <li>
            Open the PS Portal. It is very similar to opening a DualSense (PS5) controller. Be gentle
            with the plastic clips and cables.
          </li>
          <li>Unscrew and remove the faulty analog stick module. No soldering is needed.</li>
          <li>Fit the new module and fasten the screws.</li>
          <li>Close the device.</li>
          <li>Start a game and check that the character and camera stay still.</li>
        </ol>
      </Section>

      <Photos items={[[photo, "PS Portal opened on the side with the analog stick module"]]} />
    </>
  );
}
