import { Section, Photos, Note, Testers } from "../../components/Articles/blocks";
import { HDMI_PS4_FAT } from "../../components/HDMITester/HDMI_PS4_FAT";
import { HDMI_PS4_SLIM } from "../../components/HDMITester/HDMI_PS4_SLIM";
import { HDMI_PS4_PRO } from "../../components/HDMITester/HDMI_PS4_PRO";
import photo1 from "../photos/ps4-hdmi-1.webp";
import photo3 from "../photos/ps4-hdmi-3.webp";
import photo4 from "../photos/ps4-hdmi-4.webp";

export const meta = {
  title: "PS4 HDMI Port Replacement",
  seoTitle: "PS4 HDMI Port Replacement – Fix No Video Signal",
  description:
    "Diagnose and replace a damaged PS4 HDMI port: symptoms, checks to run first, repair steps and tester readings.",
  type: "repair",
  platforms: ["playstation"],
  appliesTo: ["PS4", "PS4 Slim", "PS4 Pro"],
  date: "2025-09-15",
  difficulty: "Advanced",
  tools: ["Hot air station", "Board preheater", "Soldering iron", "Flux and solder", "HDMI diode tester and multimeter"],
  parts: ["HDMI port"],
  warning: "Replacing HDMI requires experience and the right equipment!",
};

export default function Article() {
  return (
    <>
      <Note>
        On the CUH-1116 (PS4 FAT), PIN 4 on the new HDMI port may show red before the first console
        startup. After the initial boot, the same PIN usually turns green on the tester – this is
        normal behavior.
      </Note>

      <Section title="Problem">
        <ul>
          <li>Visible mechanical damage to the port or surrounding area.</li>
          <li>Video or audio signal depends on cable movement or position.</li>
          <li>No video or audio output, even though the console powers on.</li>
        </ul>
      </Section>

      <Section title="Diagnostics">
        <ol>
          <li>Inspect the HDMI port for physical or mechanical damage.</li>
          <li>
            Check the console indicator light – a solid white light means the console is working
            properly.
          </li>
          <li>Connect a controller to confirm that the console responds to input.</li>
          <li>
            Perform a diode test as shown below. Readings may vary slightly, but focus on the correct
            position of the green, red, and white pins – they indicate proper signal line continuity.
          </li>
        </ol>
        <Testers>
          <HDMI_PS4_FAT />
          <HDMI_PS4_SLIM />
          <HDMI_PS4_PRO />
        </Testers>
      </Section>

      <Section title="Repair steps">
        <ol>
          <li>
            Use hot air at around 420°C with airflow level 2–3. Preheat the board to approximately
            160°C.
          </li>
          <li>Apply flux and a small amount of fresh solder to prepare the joints.</li>
          <li>Heat the area evenly – using a soldering iron may help to release the pins more easily.</li>
          <li>
            Be careful with the small SMD components located behind the HDMI port – they can be easily
            displaced or damaged by excess heat.
          </li>
          <li>Clean the solder pads thoroughly once the damaged port is removed.</li>
          <li>Align and solder the new HDMI port in place, ensuring all pins are properly seated.</li>
        </ol>
      </Section>

      <Section title="Testing">
        <ol>
          <li>Perform another diode test to confirm correct readings.</li>
          <li>
            Connect the console to a display and verify that both video and audio output work
            correctly.
          </li>
        </ol>
      </Section>

      <Photos items={[photo1, photo3, photo4].map((photo) => [photo, "PS4 HDMI port replacement"])} />
    </>
  );
}
