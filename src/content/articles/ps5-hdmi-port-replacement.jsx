import { Section, Photos, Note, Testers, Tester } from "../../components/Articles/blocks";
import { HDMI_PS5_FAT } from "../../components/HDMITester/HDMI_PS5_FAT";
import { HDMI_PS5_PRO } from "../../components/HDMITester/HDMI_PS5_PRO";
import photo1 from "../photos/ps5-hdmi-1.webp";
import photo2 from "../photos/ps5-hdmi-2.webp";
import photo3 from "../photos/ps5-hdmi-3.webp";

export const meta = {
  title: "PS5 HDMI Port Not Working: Diagnosis and Replacement",
  seoTitle: "PS5 HDMI Port Repair – No Signal Diagnosis and Replacement",
  description:
    "PS5 powers on but shows no picture? Check whether the HDMI port is damaged and see how to replace it.",
  type: "repair",
  platforms: ["playstation"],
  appliesTo: ["PS5", "PS5 Slim", "PS5 Pro"],
  date: "2025-09-10",
  difficulty: "Advanced",
  tools: ["Hot air station", "Board preheater", "Flux and solder", "HDMI diode tester and multimeter"],
  parts: ["HDMI port"],
  warning: "This repair requires experience – incorrect technique can damage the motherboard.",
};

export default function Article() {
  return (
    <>
      <p>
        If your <strong>PS5 has no signal</strong>, no image on the screen, or the HDMI connection
        only works when the cable is moved — the HDMI port may be damaged. Before opening the
        console, check if the system is actually working.
      </p>

      <Section title="Quick check: is your PS5 working?">
        <ol>
          <li>Turn on the console.</li>
          <li>Look for a solid white light.</li>
          <li>Connect a controller.</li>
          <li>
            Open the <Tester /> and press buttons.
          </li>
          <li>If inputs are detected → console works, HDMI is likely the issue.</li>
        </ol>
      </Section>

      <Section title="Common HDMI problems">
        <ul>
          <li>Visible mechanical damage inside the port</li>
          <li>Signal appears/disappears when moving the cable</li>
          <li>No video or audio output at all</li>
        </ul>
      </Section>

      <Section title="Diagnostics">
        <ol>
          <li>Inspect HDMI port for bent or broken pins.</li>
          <li>Check console LED (white = system is running).</li>
          <li>Confirm controller input works.</li>
          <li>Perform a diode test – compare readings with reference values below.</li>
        </ol>
        <Testers>
          <HDMI_PS5_FAT />
          <HDMI_PS5_PRO />
        </Testers>
      </Section>

      <Section title="HDMI port replacement">
        <ol>
          <li>Preheat the board to ~160°C. Use hot air at ~420°C (airflow 2–3).</li>
          <li>Apply flux and a small amount of fresh solder.</li>
          <li>Heat evenly until solder melts completely.</li>
          <li>Carefully remove the HDMI port.</li>
          <li>Watch out for nearby SMD components — they are easy to move or damage.</li>
          <li>Clean pads thoroughly.</li>
          <li>Align and solder the new HDMI port.</li>
        </ol>
      </Section>

      <Section title="Testing after repair">
        <ol>
          <li>Repeat diode test and compare values.</li>
          <li>Connect PS5 to a TV or monitor.</li>
          <li>Check if image is stable and not flickering.</li>
          <li>Verify audio output works correctly.</li>
        </ol>
        <Note>
          If the console works but you had no signal before — HDMI replacement solved the issue.
        </Note>
      </Section>

      <Photos
        items={[
          [photo1, "PS5 HDMI port damage example"],
          [photo2, "PS5 HDMI port replacement process"],
          [photo3, "PS5 motherboard HDMI repair"],
        ]}
      />
    </>
  );
}
