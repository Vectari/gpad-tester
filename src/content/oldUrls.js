// Addresses used before December 2026. Netlify redirects them (public/_redirects),
// this list catches whatever gets past it. Do not add new articles here.
const HDMI_PS4 = "/guides/ps4-hdmi-port-replacement";
const HDMI_PS5 = "/guides/ps5-hdmi-port-replacement";
const XBOX_DRIFT = "/guides/xbox-controller-stick-drift";
const PS5_PAD = "/guides/Sony/PS5 Gamepad (DualSense)";
const DRIFT_TEXT = "Gamepad drift on new analog and manual resistance adjustment";

export const OLD_ARTICLES = {
  [`${PS5_PAD}/PS5 Gamepad analog drift fix`]: "/guides/ps5-controller-stick-drift",
  [`${PS5_PAD}/PS5 Gamepad analog replacement`]: "/guides/ps5-analog-stick-replacement",
  [`${PS5_PAD}/PS5 Gamepad buttons not working`]: "/guides/ps5-controller-buttons-not-working",
  [`${PS5_PAD}/PS5 Gamepad (DualSense) USB-C Replacement`]: "/guides/ps5-controller-usb-c-replacement",
  "/guides/Sony/PS5 Gamepad (DualSense Edge)/PS5 Edge Gamepad analog replacement and calibration: HALLA, TMR, original":
    "/guides/dualsense-edge-stick-replacement",
  "/guides/Sony/PlayStation 4 FAT (PS4)/PS4 FAT HDMI Replacement": HDMI_PS4,
  "/guides/Sony/PlayStation 4 Slim (PS4 Slim)/PS4 Slim HDMI Replacement": HDMI_PS4,
  "/guides/Sony/PlayStation 4 PRO (PS4 PRO)/PS4 PRO HDMI Replacement": HDMI_PS4,
  "/guides/Sony/PlayStation 5 (PS5)/PS5 HDMI Replacement": HDMI_PS5,
  "/guides/Sony/PlayStation 5 Slim (PS5 Slim)/PS5 Slim HDMI Replacement": HDMI_PS5,
  "/guides/Sony/PlayStation 5 PRO (PS5 PRO)/PS5 PRO HDMI Replacement": HDMI_PS5,
  [`/guides/Microsoft/Xbox One Gamepad/XBOX ONE ${DRIFT_TEXT}`]: XBOX_DRIFT,
  [`/guides/Microsoft/Xbox Series Gamepad/XBOX Series ${DRIFT_TEXT}`]: XBOX_DRIFT,
  "/guides/Microsoft/Xbox Series Gamepad/Xbox Series Gamepad loud or sticky LT or RT buttons":
    "/guides/xbox-series-loud-or-sticky-triggers",
  "/guides/HDMI/All consoles/All consoles HDMI diode test": "/guides/console-hdmi-diode-test",
  "/guides/USB-C/PS5 Gamepad (DualSense)/PS5 Gamepad (DualSense) USB-C diode test":
    "/guides/ps5-controller-usb-c-diode-test",
  "/guides/USB-C/XBOX Series Gamepad/XBOX Series Gamepad USB-C diode test":
    "/guides/xbox-series-controller-usb-c-diode-test",
};

// Old category lists
const OLD_SECTIONS = {
  Sony: "/guides/playstation",
  Microsoft: "/guides/xbox",
  Nintendo: "/guides",
  Valve: "/guides",
  HDMI: "/guides",
  "USB-C": "/guides",
};

export function findOldUrl(path) {
  let decoded = path;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    // keep the path as it is
  }
  decoded = decoded.replace(/\/+$/, "");
  return OLD_ARTICLES[decoded] || OLD_SECTIONS[decoded.split("/")[2]] || null;
}
