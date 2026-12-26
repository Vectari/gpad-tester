import { Link } from "react-router-dom";
import { Section, Photos, Note, Tester } from "../../components/Articles/blocks";
import photo1 from "../photos/ps5edge_1.webp";
import photo2 from "../photos/ps5edge_2.webp";
import photo3 from "../photos/ps5edge_3.webp";

export const meta = {
  title: "DualSense Edge Stick Replacement: Hall, TMR and Calibration",
  seoTitle: "DualSense Edge Stick Replacement – Hall, TMR & Calibration",
  description:
    "Fix DualSense Edge stick drift: replace the analog with a Hall effect, TMR or original module and calibrate it.",
  type: "repair",
  platforms: ["playstation"],
  appliesTo: ["DualSense Edge"],
  date: "2025-11-20",
  difficulty: "Advanced",
  tools: ["Hot air station", "Soldering iron", "Flux, solder and solder wick"],
  parts: ["Analog stick (Hall, TMR or original)", "Thin wire for calibration"],
};

export default function Article() {
  return (
    <>
      <p>
        If your <strong>PS5 DualSense Edge controller</strong> has issues like analog drift, random
        movement, or unresponsive input — you may need to repair or replace the analog stick. Before
        opening the controller, first <Tester>test your gamepad online</Tester> to confirm the issue.
      </p>

      <Section title="How to test DualSense Edge stick drift">
        <ol>
          <li>Connect your controller to your PC.</li>
          <li>
            Open the <Tester />.
          </li>
          <li>Move both analog sticks slowly.</li>
          <li>
            If the cursor moves on its own → you have <strong>analog drift</strong>.
          </li>
        </ol>
      </Section>

      <Section title="Calibration wire">
        <p>
          Calibrating the PS5 DualSense Edge requires adding a wire (<a href="#photo2">see photo</a>)
          that connects two points on the analog module.
        </p>
        <p>
          Supplying <strong>1.8V</strong> to the top test point is required for:
        </p>
        <ul>
          <li>the calibration process</li>
          <li>saving calibration data permanently</li>
        </ul>
      </Section>

      <Section title="Repair steps">
        <Note>The solder pads on the motherboard are very delicate — be extremely careful.</Note>
        <ol>
          <li>Set hot air station to 420°C.</li>
          <li>Set soldering iron to 420°C.</li>
          <li>Apply flux and add fresh solder to all pins.</li>
          <li>Heat evenly until solder becomes fully liquid.</li>
          <li>Carefully remove the analog stick.</li>
          <li>Clean pads using flux and solder wick.</li>
          <li>Place new analog, apply flux, solder all pins.</li>
          <li>
            Add extra wire to the top test point <a href="#photo2">(see photo)</a>.
          </li>
        </ol>
      </Section>

      <Section title="Test after repair">
        <ol>
          <li>
            Open the <Tester />.
          </li>
          <li>Move analogs in full range.</li>
          <li>
            Use the <Link to="/calibration">calibration tool</Link>.
          </li>
          <li>Check if movement is smooth and centered.</li>
          <li>Ensure no unwanted input appears.</li>
        </ol>
        <p>If everything looks stable — your repair was successful.</p>
      </Section>

      <Photos
        items={[
          [photo1, "DualSense Edge analog repair step"],
          [photo2, "DualSense Edge calibration wire connection", "photo2"],
          [photo3, "DualSense Edge analog replacement"],
        ]}
      />
    </>
  );
}
