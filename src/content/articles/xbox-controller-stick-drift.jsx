import { Section, Photos, Note, Tester } from "../../components/Articles/blocks";
import resistor from "../photos/xbox-stick-resistor.webp";

export const meta = {
  title: "Xbox One and Series Controller Stick Drift After Replacement",
  seoTitle: "Xbox One & Series Stick Drift After Replacement – Fix",
  description:
    "New analog stick still drifting on an Xbox One or Series controller? Learn why, and how to select or adjust the potentiometers.",
  type: "repair",
  platforms: ["xbox"],
  appliesTo: ["Xbox One controller", "Xbox Series X|S controller"],
  date: "2025-11-20",
  difficulty: "Advanced",
  tools: ["Hot air station", "Soldering iron", "Flux, solder and solder wick"],
  parts: ["Analog stick or potentiometers"],
  warning: "Replacing analog sticks requires experience and the right equipment!",
};

export default function Article() {
  return (
    <>
      <Section title="Why a new stick can drift">
        <p>
          The analog stick consists of two potentiometers — colored components with three pins that
          can be detached from the housing. Each has a total resistance of 10 kΩ with a tolerance of
          20%. Both potentiometers act as voltage dividers. If any deviation appears after replacing
          the analog stick, it indicates that a component with different electrical characteristics
          has been installed. The ideal solution is to recalibrate the controller. The simplest
          approach is to keep soldering the potentiometers (the three-pin parts) until proper
          operation is achieved, or to measure the old potentiometer first and select a new one with
          as close parameters as possible.
        </p>
      </Section>

      <Section title="Repair steps">
        <Note>
          The solder pads on the motherboard are very delicate and can easily come off — be careful!
        </Note>
        <ol>
          <li>Set the hot air station to 420°C.</li>
          <li>Set the soldering iron to 420°C as well.</li>
          <li>Apply flux and add a bit of fresh solder to all pins.</li>
          <li>Heat the area evenly until the solder on all legs becomes fully melted and shiny.</li>
          <li>Carefully remove the old analog stick.</li>
          <li>Clean the pads with flux and solder wick if needed.</li>
          <li>Place the new analog stick, apply flux again, and solder all pins gently.</li>
        </ol>
      </Section>

      <Section title="“Manual” resistance adjustment">
        <p>
          The Xbox Series gamepad <b>can</b> be calibrated using an Xbox One or Xbox Series console.
          However, if you don’t have access to either of them, please read the information below.
        </p>
        <p>
          The Xbox One gamepad cannot be calibrated on either a PC or the Xbox One console, which is
          why some technicians use a “manual” resistance adjustment (photo) to reduce drift on a new
          analog stick. However, this must be done with great care — applying too much correction may
          prevent the stick from reaching its full range of motion. Personally, I only use this method
          when I need a very small adjustment, such as –0.05 or –0.02.
        </p>
        <table>
          <thead>
            <tr>
              <th>Resistor value</th>
              <th>Resistance adjustment</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>43 kΩ</td>
              <td>−0.15</td>
            </tr>
            <tr>
              <td>51 kΩ</td>
              <td>−0.11</td>
            </tr>
            <tr>
              <td>100 kΩ</td>
              <td>−0.05</td>
            </tr>
            <tr>
              <td>200 kΩ</td>
              <td>−0.02</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section title="Testing">
        <p>
          Check the stick in the <Tester />.
        </p>
      </Section>

      <Photos items={[[resistor, "Xbox controller stick resistance adjustment"]]} />
    </>
  );
}
