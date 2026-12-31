import { Link } from "react-router-dom";
import { Section, Photos, Tester } from "../../components/Articles/blocks";
import photo1 from "../photos/ps4-controller-usb-board.webp";

export const meta = {
  title: "PS4 Controller USB Port Replacement (Charging Board)",
  seoTitle: "PS4 Controller USB Port Repair – Charging Board Swap",
  description:
    "DualShock 4 USB port damaged or loose? Replace the small USB board with a few screws and no soldering.",
  type: "repair",
  platforms: ["playstation"],
  appliesTo: ["DualShock 4 (PS4)"],
  date: "2026-12-31",
  difficulty: "Easy",
  tools: ["Phillips screwdriver"],
  parts: ["DualShock 4 USB (charging) board matching your controller"],
};

export default function Article() {
  return (
    <>
      <p>
        The <strong>USB port of the DualShock 4</strong> sits on its own small board. Replacing it is
        easy and does not require soldering.
      </p>

      <Section title="Symptoms">
        <ul>
          <li>Mechanical damage to the port.</li>
          <li>The connection or charging reacts to moving the cable.</li>
        </ul>
      </Section>

      <Section title="Find the right part">
        <p>
          There are several versions of the controller. Connect it by USB to the{" "}
          <Link to="/calibration">calibration tool</Link>, read the <strong>Board Model</strong> and
          order the USB board for that version. If the port is too damaged to connect, open the
          controller first and compare the old board with the one you are ordering.
        </p>
      </Section>

      <Section title="Why replace the whole board?">
        <p>
          You can solder only the USB socket, but the complete board is very cheap, so swapping it is
          quicker.
        </p>
      </Section>

      <Section title="Repair steps">
        <ol>
          <li>Undo the 4 screws that hold the housing and open the controller.</li>
          <li>The plastic parts over the USB board are held by clips. Release them gently.</li>
          <li>Undo the fifth screw, which holds the USB board to the housing.</li>
          <li>Disconnect the ribbon cable and take out the old board.</li>
          <li>Fit the new board and put the controller back together.</li>
        </ol>
      </Section>

      <Section title="Testing">
        <p>
          Connect the controller by USB, gently move the cable and check in the <Tester /> that the
          connection does not drop.
        </p>
      </Section>

      <Photos items={[[photo1, "Opened DualShock 4 with the USB board and ribbon cable removed"]]} />
    </>
  );
}
