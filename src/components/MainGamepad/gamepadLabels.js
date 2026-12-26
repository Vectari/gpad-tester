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
  return LABELS[type]?.[index] ?? fallback;
}
