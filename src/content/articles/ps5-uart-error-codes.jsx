import { Section, Note } from "../../components/Articles/blocks";
import programmerTop from "../photos/ch341a-top.webp";
import programmerBack from "../photos/ch341a-back.webp";
import connection from "../photos/ps5-uart-connection.webp";

export const meta = {
  title: "PS5 UART Error Codes: CH341A 3.3 V Mod and Wiring",
  seoTitle: "PS5 UART Error Codes – CH341A 3.3V Mod and Wiring",
  description:
    "Read PS5 error codes over UART: convert a CH341A programmer to 3.3 V, solder three wires and use Console Service Tool.",
  type: "diagnostics",
  platforms: ["playstation"],
  appliesTo: ["PS5"],
  date: "2026-12-31",
  difficulty: "Advanced",
  tools: ["CH341A programmer", "Soldering iron", "Thin wire", "Multimeter", "Windows PC with Console Service Tool"],
  warning:
    "Opening the console affects your warranty. Solder with the console unplugged and never touch the power supply while it is connected to mains.",
  tester: false,
};

const Picture = ({ src, alt, width = 700 }) => (
  <p>
    <a href={src} target="_blank" rel="noopener noreferrer">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ width: "100%", maxWidth: width, height: "auto", borderRadius: "0.5rem" }}
      />
    </a>
  </p>
);

export default function Article() {
  return (
    <>
      <p>
        The PS5 keeps a log of hardware errors and you can read it over <strong>UART</strong>, a
        simple serial connection made of two signal wires and ground. The codes tell you where to
        start looking when a console does not work. You do not need an expensive adapter: a cheap
        CH341A programmer is enough after a small modification.
      </p>

      <Section title="Convert the CH341A to 3.3 V">
        <p>
          On these popular boards the CH341A chip is powered with 5 V. Before connecting it to the
          console, move its power to 3.3 V from the voltage regulator on the same board.
        </p>
        <ol>
          <li>Carefully lift pin 28 (VCC) of the CH341A, so it no longer touches its pad.</li>
          <li>Solder a wire from the lifted pin to the 3.3 V output of the regulator (middle leg).</li>
          <li>
            Solder a second wire from pin 9 (V3) to the same 3.3 V output (the large tab of the
            regulator).
          </li>
          <li>Set the jumper to pins 2-3 (TTL mode). Without it there is no serial port.</li>
          <li>Plug the programmer in and check that TXD and RXD show about 3.3 V against GND.</li>
        </ol>
        <Picture src={programmerTop} alt="CH341A with the two 3.3 V wires and the jumper on pins 2-3" width={300} />
      </Section>

      <Section title="Solder the wires">
        <p>Only three wires are needed. TX and RX are crossed:</p>
        <table>
          <thead>
            <tr>
              <th>CH341A</th>
              <th>PS5</th>
              <th>Wire in my photos</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>TXD</td><td>RX</td><td>Red</td></tr>
            <tr><td>RXD</td><td>TX</td><td>Yellow</td></tr>
            <tr><td>GND</td><td>GND</td><td>Black</td></tr>
          </tbody>
        </table>
        <Note>Do not connect the 3.3 V or 5 V pin of the programmer to the console.</Note>
        <Picture src={programmerBack} alt="Back of the CH341A with wires on TXD, RXD and GND" width={300} />
        <p>
          The pads are in a different place depending on the motherboard revision. My photo below
          shows an EDM-03x board. For other revisions see the{" "}
          <a
            href="https://consoleservicetool.com/tsb/sony/playstation5/uart/gettingstarted"
            target="_blank"
            rel="noopener noreferrer"
          >
            Console Service Tool guide
          </a>
          .
        </p>
        <Picture src={connection} alt="Three UART wires soldered to a PS5 motherboard" />
      </Section>

      <Section title="Read the error codes">
        <p>
          I use{" "}
          <a href="https://consoleservicetool.com/" target="_blank" rel="noopener noreferrer">
            Console Service Tool
          </a>{" "}
          and I recommend it.
        </p>
        <ol>
          <li>Connect the programmer to the PC and power to the console (standby is enough to start).</li>
          <li>Open the PlayStation 5 UART tools and choose your serial port.</li>
          <li>Choose <strong>Read All Codes</strong> and save the result before clearing anything.</li>
          <li>If you get “Operation Cancelled”, swap TX and RX.</li>
        </ol>
        <p>
          For codes in other power states and for other board revisions, follow the{" "}
          <a
            href="https://consoleservicetool.com/tsb/sony/playstation5/uart/gettingstarted"
            target="_blank"
            rel="noopener noreferrer"
          >
            official Console Service Tool guide
          </a>
          .
        </p>
      </Section>

      <p>This site is not affiliated with Sony Interactive Entertainment.</p>
    </>
  );
}
