import { Testers } from "../../components/Articles/blocks";
import { USB_XBOX_SERIES_GAMEPAD } from "../../components/USBTester/USB_XBOX_SERIES_GAMEPAD";

export const meta = {
  title: "Xbox Series Controller USB-C Diode Test",
  seoTitle: "Xbox Series Controller USB-C Diode Test – Pin Readings",
  description:
    "Reference USB-C diode readings for the Xbox Series controller to help find a faulty port or line.",
  type: "diagnostics",
  platforms: ["xbox"],
  appliesTo: ["Xbox Series X|S controller"],
  date: "2025-10-01",
  tools: ["Multimeter with diode mode"],
};

export default function Article() {
  return (
    <>
      <p>Reference readings for the USB-C port of the Xbox Series controller.</p>
      <Testers>
        <USB_XBOX_SERIES_GAMEPAD />
      </Testers>
    </>
  );
}
