import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { findArticle, PLATFORMS } from "../content/articles";
import { findOldUrl } from "../content/oldUrls";

const SITE = "https://gpadtester.com";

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
};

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
  if (path.startsWith("/guides/")) {
    path = findOldUrl(path) || path;
  }
  if (PAGES[path]) return { path, ...PAGES[path] };

  // Titles of articles come from their meta in content/articles
  const slug = path.split("/")[2];
  if (path.startsWith("/guides/")) {
    const article = findArticle(slug);
    if (article) {
      return {
        path,
        title: article.seoTitle || article.title,
        description: article.description,
      };
    }
    if (PLATFORMS[slug]) {
      return {
        path,
        title: `${PLATFORMS[slug]} Controller and Console Repair Guides`,
        description: `${PLATFORMS[slug]} repair guides and diagnostics for controllers and consoles.`,
      };
    }
    return { path, ...HOME, noindex: true };
  }

  return { path, ...HOME };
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
