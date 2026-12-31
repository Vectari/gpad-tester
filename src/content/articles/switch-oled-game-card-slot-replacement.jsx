import { Section, Photos, Note } from "../../components/Articles/blocks";
import photo1 from "../photos/switch-oled-sub-board.webp";

export const meta = {
  title: "Nintendo Switch OLED Game Card Slot Replacement",
  seoTitle: "Switch OLED Game Card Slot, SD Reader and Headphone Jack Fix",
  description:
    "Replace the Switch OLED game card slot, microSD reader and headphone jack. All three sit on one board and no soldering is needed.",
  type: "repair",
  platforms: ["nintendo"],
  appliesTo: ["Nintendo Switch OLED"],
  date: "2026-12-31",
  difficulty: "Easy",
  tools: ["Phillips screwdriver", "Y-tip (tri-wing) screwdriver"],
  parts: ["Game card slot board (with microSD reader and headphone jack)"],
  warning: "Disconnect the battery right after opening the console.",
  tester: false,
};

export default function Article() {
  return (
    <>
      <p>
        On the Switch OLED the <strong>game card slot</strong>, the <strong>microSD card reader</strong>{" "}
        and the <strong>headphone jack</strong> are all on one board. If any of them fails, you can
        replace the whole board with two screwdrivers and no soldering. It is an easy and pleasant
        repair, as long as you work carefully.
      </p>

      <Section title="Whole board or just the slot?">
        <p>
          You can also buy the game card slot alone and solder it in. I used to do that, but after a
          few uses the slots I bought started having problems with the mechanism that locks the card.
          Since then I replace the whole board in every Nintendo console, and the problem is gone.
        </p>
      </Section>

      <Section title="Repair steps">
        <ol>
          <li>Open the console.</li>
          <li>Disconnect the battery.</li>
          <li>Remove the old board.</li>
          <li>Install the new board and put the console back together in reverse order.</li>
        </ol>
      </Section>

      <Section title="Testing">
        <p>Check all three parts: start a game from a card, read a microSD card and plug in headphones.</p>
      </Section>

      <Photos items={[[photo1, "Switch OLED board with the game card slot, microSD reader and headphone jack, loose and installed"]]} />
    </>
  );
}
