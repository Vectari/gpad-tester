import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://gpadtester.com";

const PS5 = "/guides/Sony/PS5 Gamepad (DualSense)";
const PS5_HDMI = "/guides/Sony/PlayStation 5 (PS5)/PS5 HDMI Replacement";
const PS4_HDMI =
  "/guides/Sony/PlayStation 4 FAT (PS4)/PS4 FAT HDMI Replacement";
const XONE_DRIFT =
  "/guides/Microsoft/Xbox One Gamepad/XBOX ONE Gamepad drift on new analog and manual resistance adjustment";

const HOME = {
  title: "Gamepad Tester – Online Controller Test for PS5, PS4 & Xbox",
  description:
    "Free online gamepad tester. Check buttons, sticks, stick drift, triggers, vibration and microphone on PS5, PS4 and Xbox controllers. No download needed.",
};

const PAGES = {
  "/": HOME,
  "/calibration": {
    title: "PS5 & PS4 Controller Calibration Online – Fix Stick Center",
    description:
      "Calibrate DualSense, DualSense Edge and DualShock 4 analog sticks in your browser. Set stick center and range. Windows with Chrome or Edge required.",
  },
  "/ps-controller-test": {
    title: "PS5 & PS4 Controller Test – Full Hardware Check Online",
    description:
      "Test DualSense, DualSense Edge and DualShock 4 in your browser: buttons, touchpad, gyro, adaptive triggers, vibration, lights, speaker and microphone.",
  },
  "/guides": {
    title: "Controller and Console Repair Guides | GPadTester",
    description:
      "Repair guides for controllers and consoles: stick drift, analog replacement, USB-C and HDMI ports, buttons and triggers.",
  },
  "/about": {
    title: "About GPadTester.com",
    description:
      "Learn about GPadTester.com, the online tool for testing and calibrating game controllers.",
  },
  [`${PS5}/PS5 Gamepad analog drift fix`]: {
    title: "How to Fix PS5 Controller Stick Drift – Repair Guide",
    description:
      "Step-by-step DualSense stick drift repair: diagnose the problem, desolder the damaged potentiometer and test the result.",
  },
  [`${PS5}/PS5 Gamepad analog replacement`]: {
    title: "PS5 Controller Analog Stick Replacement Guide",
    description:
      "How to replace a DualSense analog stick module: diagnostics, desoldering temperatures, soldering the new part and testing.",
  },
  [`${PS5}/PS5 Gamepad buttons not working`]: {
    title: "PS5 Controller Buttons Not Working? How to Fix Them",
    description:
      "Fix unresponsive or stiff DualSense buttons and L2/R2 triggers: clean the flex cable contacts, check the rubber pads and replace parts.",
  },
  [`${PS5}/PS5 Gamepad (DualSense) USB-C Replacement`]: {
    title: "PS5 Controller USB-C Port Replacement Guide",
    description:
      "DualSense not charging or disconnecting? Diagnose a damaged USB-C port, run a diode test and replace the port with hot air.",
  },
  "/guides/Sony/PS5 Gamepad (DualSense Edge)/PS5 Edge Gamepad analog replacement and calibration: HALLA, TMR, original":
    {
      title: "DualSense Edge Stick Replacement – Hall, TMR & Calibration",
      description:
        "Fix DualSense Edge stick drift: replace the analog with a Hall effect, TMR or original module and calibrate it.",
    },
  [PS5_HDMI]: {
    title: "PS5 HDMI Port Repair – No Signal Diagnosis and Replacement",
    description:
      "PS5 powers on but shows no picture? Check whether the HDMI port is damaged and see how to replace it.",
  },
  [PS4_HDMI]: {
    title: "PS4 HDMI Port Replacement – Fix No Video Signal",
    description:
      "Diagnose and replace a damaged PS4 HDMI port: symptoms, checks to run first, repair steps and tester readings.",
  },
  [XONE_DRIFT]: {
    title: "Xbox Stick Drift After Replacement – Adjust the Resistance",
    description:
      "New analog stick still drifting? Learn how mismatched potentiometers cause it and how to select or adjust them on Xbox controllers.",
  },
  "/guides/Microsoft/Xbox Series Gamepad/Xbox Series Gamepad loud or sticky LT or RT buttons":
    {
      title: "Xbox Series Controller Loud or Sticky Triggers – Fix",
      description:
        "Quiet noisy LT and RT triggers or stop them sticking: clean the old rubber pads and fit new ones.",
    },
  "/guides/HDMI/All consoles/All consoles HDMI diode test": {
    title: "Console HDMI Port Diode Test – Pin Readings",
    description:
      "Reference diode mode readings for checking HDMI ports on game consoles with an HDMI tester.",
  },
  "/guides/USB-C/PS5 Gamepad (DualSense)/PS5 Gamepad (DualSense) USB-C diode test":
    {
      title: "PS5 Controller USB-C Diode Test – Pin Readings",
      description:
        "Reference USB-C diode readings for the PS5 DualSense controller to help find a faulty port or line.",
    },
  "/guides/USB-C/XBOX Series Gamepad/XBOX Series Gamepad USB-C diode test": {
    title: "Xbox Series Controller USB-C Diode Test – Pin Readings",
    description:
      "Reference USB-C diode readings for the Xbox Series controller to help find a faulty port or line.",
  },
};

// Pages with the same content point to one main address
const DUPLICATES = {
  "/guides/Sony/PlayStation 4 Slim (PS4 Slim)/PS4 Slim HDMI Replacement":
    PS4_HDMI,
  "/guides/Sony/PlayStation 4 PRO (PS4 PRO)/PS4 PRO HDMI Replacement": PS4_HDMI,
  "/guides/Sony/PlayStation 5 Slim (PS5 Slim)/PS5 Slim HDMI Replacement":
    PS5_HDMI,
  "/guides/Sony/PlayStation 5 PRO (PS5 PRO)/PS5 PRO HDMI Replacement": PS5_HDMI,
  "/guides/Microsoft/Xbox Series Gamepad/XBOX Series Gamepad drift on new analog and manual resistance adjustment":
    XONE_DRIFT,
};

// Empty categories that should not appear in Google
const EMPTY = ["/guides/Nintendo", "/guides/Valve"];

function setTag(selector, tag, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.head.appendChild(document.createElement(tag));
  }
  Object.entries(attributes).forEach(([key, value]) =>
    element.setAttribute(key, value),
  );
}

function getSeo(pathname) {
  let path = pathname;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    // keep the original path if it cannot be decoded
  }
  path = path.replace(/\/+$/, "") || "/";

  if (path === "/main" || path.startsWith("/main/")) path = "/";
  path = DUPLICATES[path] || path;

  const noindex = EMPTY.some(
    (empty) => path === empty || path.startsWith(`${empty}/`),
  );

  // Category and device lists inside Guides
  const fallback = path.startsWith("/guides/")
    ? {
        title: `${path.split("/").pop()} Repair Guides | GPadTester`,
        description: `Repair guides for ${path.split("/").pop()}.`,
      }
    : HOME;

  return { path, noindex, ...(PAGES[path] || fallback) };
}

export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { path, title, description, noindex } = getSeo(pathname);

    document.title = title;
    setTag('meta[name="description"]', "meta", {
      name: "description",
      content: description,
    });
    setTag('link[rel="canonical"]', "link", {
      rel: "canonical",
      href: SITE + encodeURI(path),
    });

    if (noindex) {
      setTag('meta[name="robots"]', "meta", {
        name: "robots",
        content: "noindex",
      });
    } else {
      document.head.querySelector('meta[name="robots"]')?.remove();
    }
  }, [pathname]);
}
