import { getGamepadType } from "../MainGamepad/gamepadLabels";

// USB and Bluetooth product ids, Chrome ("Product: 0b13") and Firefox ("045e-0b13-")
const productId = (id) =>
  id.toLowerCase().match(/product: ([0-9a-f]{4})|^045e-([0-9a-f]{4})-|^054c-([0-9a-f]{4})-/)
    ?.slice(1)
    .find(Boolean);

const XBOX_SERIES = ["0b12", "0b13"];
const XBOX_ONE = ["02d1", "02dd", "02e0", "02e3", "02ea", "02fd", "0b00", "0b05", "0b20", "0b22"];

// Returns { variant, unsure }. "unsure" means that the browser does not tell
// which Xbox it is: on Windows both often appear as "Xbox 360 Controller".
export function getControllerVariant(pad) {
  const type = getGamepadType(pad.id);
  const product = productId(pad.id);

  if (type === "playstation") {
    const dualSense = /0ce6|0df2|dualsense/i.test(pad.id);
    return { variant: dualSense ? "ds5" : "ds4", unsure: false };
  }
  if (type === "xbox") {
    if (XBOX_SERIES.includes(product)) return { variant: "xseries", unsure: false };
    if (XBOX_ONE.includes(product)) return { variant: "xone", unsure: false };
    return { variant: "xseries", unsure: true };
  }
  return { variant: pad.buttons.length === 17 ? "xseries" : "ds4", unsure: false };
}
