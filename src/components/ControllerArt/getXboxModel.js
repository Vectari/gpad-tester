// USB and Bluetooth product ids, Chrome ("Product: 0b13") and Firefox ("045e-0b13-")
const XBOX_SERIES = ["0b12", "0b13"];
const XBOX_ONE = ["02d1", "02dd", "02e0", "02e3", "02ea", "02fd", "0b00", "0b05", "0b20", "0b22"];

// Returns "xseries", "xone" or null when the browser does not tell which one it
// is: on Windows both often appear as "Xbox 360 Controller".
export function getXboxModel(id) {
  const match = id.toLowerCase().match(/product: ([0-9a-f]{4})|^045e-([0-9a-f]{4})-/);
  const product = match?.[1] || match?.[2];
  if (XBOX_SERIES.includes(product)) return "xseries";
  if (XBOX_ONE.includes(product)) return "xone";
  return null;
}
