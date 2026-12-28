import { getNintendoModel } from "../ControllerArt/nintendo";

// Button names follow the "standard" Gamepad API mapping: the array index is the button number.
const LABELS = {
  xbox: [
    "A",
    "B",
    "X",
    "Y",
    "LB",
    "RB",
    "LT",
    "RT",
    "View",
    "Menu",
    "LS",
    "RS",
    "↑",
    "↓",
    "←",
    "→",
    "Xbox",
    "Share",
  ],
  playstation: [
    "✕",
    "○",
    "□",
    "△",
    "L1",
    "R1",
    "L2",
    "R2",
    "Share",
    "Options",
    "L3",
    "R3",
    "↑",
    "↓",
    "←",
    "→",
    "PS",
    "Touch",
  ],
  // Nintendo: B is the bottom face button and A is the right one.
  // Buttons 18-21 are SL and SR of two Joy-Cons used as a pair.
  pair: [
    "B", "A", "Y", "X", "L", "R", "ZL", "ZR", "−", "+", "LS", "RS",
    "↑", "↓", "←", "→", "Home", "Capture",
    "SL (L)", "SR (L)", "SL (R)", "SR (R)",
  ],
  pro: [
    "B", "A", "Y", "X", "L", "R", "ZL", "ZR", "−", "+", "LS", "RS",
    "↑", "↓", "←", "→", "Home", "Capture",
  ],
  // A single Joy-Con held sideways: the arrows point where they do in your
  // hands. Empty places are numbers which that Joy-Con does not have.
  left: [
    "↓", "→", "←", "↑", "SL", "SR", "ZL", null, "L", "−", "LS",
    null, null, null, null, null, "Capture",
  ],
  right: [
    "A", "X", "B", "Y", "SL", "SR", null, "ZR", "R", "+", "RS",
    null, null, null, null, null, "Home",
  ],
};

export function getGamepadType(id = "") {
  const name = id.toLowerCase();
  // Chrome reports "Vendor: 054c", Firefox starts the id with "054c-"
  if (/vendor: 054c|^054c-|dualsense|dualshock|playstation/.test(name)) {
    return "playstation";
  }
  if (/vendor: 045e|^045e-|xbox|xinput/.test(name)) {
    return "xbox";
  }
  if (getNintendoModel(name)) {
    return "nintendo";
  }
  return "generic";
}

export function getButtonLabel(index, pad) {
  const fallback = `B${index}`;
  // Without the standard mapping the button order is unknown, so keep numbers
  if (!pad || pad.mapping !== "standard") return fallback;

  const type = getGamepadType(pad.id);
  // DualSense calls the left menu button "Create" instead of "Share"
  if (
    type === "playstation" &&
    index === 8 &&
    /0ce6|0df2|dualsense/i.test(pad.id)
  ) {
    return "Create";
  }
  if (type === "nintendo") {
    return LABELS[getNintendoModel(pad.id)][index] ?? fallback;
  }
  return LABELS[type]?.[index] ?? fallback;
}
