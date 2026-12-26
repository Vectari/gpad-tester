import { Link } from "react-router-dom";
import { Section, Photos, Note } from "../../components/Articles/blocks";
import removed from "../photos/xbox-one-x-tdp158-removed.webp";
import oldAndNew from "../photos/xbox-one-x-tdp158-old-and-new-chip.webp";
import newChip from "../photos/xbox-one-x-tdp158-new-chip.webp";

export const meta = {
  title: "Xbox One X and One S HDMI Retimer Replacement (TDP158, 75DP159)",
  seoTitle: "Xbox One X / One S No Picture – HDMI Retimer Replacement",
  description:
    "No picture or dots on the screen with a good HDMI port? Symptoms and replacement of the TDP158 (Xbox One X) and 75DP159 (One S) retimer.",
  type: "repair",
  platforms: ["xbox"],
  appliesTo: ["Xbox One X", "Xbox One S"],
  date: "2026-12-27",
  difficulty: "Advanced",
  tools: ["Hot air station", "Board preheater", "Soldering iron", "Flux and solder", "Multimeter"],
  parts: ["TDP158 (Xbox One X)", "SN75DP159, 5×5 mm (Xbox One S)"],
  warning: "Replacing the retimer requires experience and the right equipment!",
  tester: false,
};

export default function Article() {
  return (
    <>
      <p>
        The HDMI retimer is the chip between the processor and the HDMI port. When it fails, the port
        itself can be perfectly fine while the console shows a broken picture or none at all.
      </p>

      <Section title="Symptoms">
        <ul>
          <li>No picture.</li>
          <li>Picture problems, such as dots on the screen.</li>
          <li>The console only works in lower resolutions.</li>
          <li>
            Picture appears in the safe startup mode (start the console while holding the Pair and
            Eject buttons).
          </li>
          <li>
            The <Link to="/guides/console-hdmi-diode-test">HDMI port diode readings</Link> are
            correct.
          </li>
        </ul>
        <p>
          A tip from experience: if there is no picture but you can still pair a controller
          wirelessly, the system is most likely running. That is another sign that replacing the
          retimer should be enough.
        </p>
      </Section>

      <Section title="Which chip do you need?">
        <ul>
          <li>
            <strong>Xbox One X:</strong> TDP158.
          </li>
          <li>
            <strong>Xbox One S:</strong> SN75DP159 (marked 75DP159). Buy the 5×5 mm, 40-pin version,
            as a larger package of this chip is also sold.
          </li>
        </ul>
      </Section>

      <Section title="Check the HDMI line filters first">
        <p>
          Before replacing the retimer, check the filters on the HDMI lines, because they can fail
          too. Set your multimeter to diode test (with the beeper), put one probe on each side of
          the filter and make sure every line conducts.
        </p>
        <p>
          If you have no spare filter, the line can be bridged with a wire. This works as a last
          resort, but it is not a recommended repair.
        </p>
      </Section>

      <Section title="Repair steps">
        <Note>Do not skip preheating the board from below.</Note>
        <ol>
          <li>Strip the console down to the bare motherboard.</li>
          <li>Preheat the board from below to 150°C.</li>
          <li>Apply flux and remove the old chip with hot air at 420°C.</li>
          <li>
            Run the soldering iron tip with a little solder over the pads of the new chip. It will
            solder to the board much more easily.
          </li>
          <li>Position the new chip and solder it with hot air.</li>
        </ol>
      </Section>

      <Photos
        items={[
          [removed, "Xbox One X motherboard with the TDP158 retimer removed"],
          [oldAndNew, "Removed Xbox One X retimer next to the new TDP158"],
          [newChip, "New TDP158 retimer soldered next to the Xbox One X HDMI port"],
        ]}
      />
    </>
  );
}
