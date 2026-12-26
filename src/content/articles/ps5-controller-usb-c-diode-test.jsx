import { Link } from "react-router-dom";
import { Testers } from "../../components/Articles/blocks";
import { USB_PS5_GAMEPAD } from "../../components/USBTester/USB_PS5_GAMEPAD";

export const meta = {
  title: "PS5 Controller USB-C Diode Test",
  seoTitle: "PS5 Controller USB-C Diode Test – Pin Readings",
  description:
    "Reference USB-C diode readings for the PS5 DualSense controller to help find a faulty port or line.",
  type: "diagnostics",
  platforms: ["playstation"],
  appliesTo: ["DualSense (PS5)"],
  date: "2025-09-19",
  tools: ["Multimeter with diode mode"],
};

export default function Article() {
  return (
    <>
      <p>
        Reference readings for the USB-C port of the DualSense controller. If the port turns out to
        be faulty, see the{" "}
        <Link to="/guides/ps5-controller-usb-c-replacement">USB-C port replacement guide</Link>.
      </p>
      <Testers>
        <USB_PS5_GAMEPAD />
      </Testers>
    </>
  );
}
