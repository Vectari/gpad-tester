import { Link } from "react-router-dom";
import { Section, Photos, Note } from "../../components/Articles/blocks";
import oldChip from "../photos/ps4-retimer-old-during-removal.webp";
import removed from "../photos/ps4-retimer-removed.webp";
import newChip from "../photos/ps4-retimer-new.webp";

export const meta = {
  title: "PS4 HDMI Retimer Replacement (MN86471A)",
  seoTitle: "PS4 No Picture – MN86471A HDMI Chip Replacement",
  description:
    "Replacing the Panasonic MN86471A HDMI chip in PS4 CUH-1004 and CUH-1116: metal shield, line filter check and soldering temperatures.",
  type: "repair",
  platforms: ["playstation"],
  appliesTo: ["PS4 CUH-1004", "PS4 CUH-1116"],
  date: "2026-12-27",
  difficulty: "Advanced",
  tools: ["Hot air station", "Board preheater", "Soldering iron", "Flux and solder", "Multimeter"],
  parts: ["Panasonic MN86471A"],
  warning: "Replacing the retimer requires experience and the right equipment!",
  tester: false,
};

export default function Article() {
  return (
    <>
      <p>
        In PS4 models CUH-1004 and CUH-1116 the Panasonic MN86471A chip drives the HDMI output. If
        there is no picture or the picture is broken although the port is fine, this chip is a likely
        cause.
      </p>

      <Section title="Before you start">
        <p>
          Check the port first with the{" "}
          <Link to="/guides/console-hdmi-diode-test">HDMI diode test</Link>. A damaged port is
          covered in the <Link to="/guides/ps4-hdmi-port-replacement">PS4 HDMI port guide</Link>.
        </p>
      </Section>

      <Section title="Check the four line filters">
        <p>
          Next to the chip there are four grey filters. Each one carries two lines, so there are 8
          paths to check. Set your multimeter to diode test (with the beeper) and measure from one
          side of the filter to the other. All 8 paths must conduct.
        </p>
        <p>
          Do this before replacing the retimer, as the filters can also fail. If you have no spare
          filter, the line can be bridged with a wire. This works as a last resort, but it is not a
          recommended repair.
        </p>
      </Section>

      <Section title="Repair steps">
        <Note>Do not skip preheating the board from below.</Note>
        <ol>
          <li>Strip the console down to the bare motherboard.</li>
          <li>Preheat the board from below to 150°C.</li>
          <li>Remove the metal shield covering the chip.</li>
          <li>Apply flux and remove the old chip with hot air at 420°C.</li>
          <li>
            Run the soldering iron tip with a little solder over the pins of the new chip. It will
            solder to the board much more easily.
          </li>
          <li>Position the new chip, solder it and check all pins for bridges.</li>
          <li>Refit the metal shield.</li>
        </ol>
      </Section>

      <Photos
        items={[
          [oldChip, "Old MN86471A chip during removal from a PS4 motherboard"],
          [removed, "PS4 board with the retimer removed and the four grey line filters"],
          [newChip, "New MN86471A HDMI chip soldered to the PS4 motherboard"],
        ]}
      />
    </>
  );
}
