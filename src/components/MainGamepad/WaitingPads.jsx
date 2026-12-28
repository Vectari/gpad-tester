import { useEffect, useState } from "react";
import { ControllerArt } from "../ControllerArt/ControllerArt";
import { WaitingPad } from "./MainGamepad.styles";

// The first one is shown when the page loads, the next ones are picked at random
const MODELS = [
  "ds5",
  "edge",
  "ds4",
  "xseries",
  "xone",
  "joyconPair",
  "switchpro",
];
const CHANGE_EVERY = 6000;

const nextModel = (current) => {
  const others = MODELS.filter((model) => model !== current);
  return others[Math.floor(Math.random() * others.length)];
};

export function WaitingPads() {
  const [active, setActive] = useState(MODELS[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => setActive(nextModel), CHANGE_EVERY);
    return () => clearInterval(interval);
  }, []);

  return (
    <WaitingPad aria-hidden="true">
      {MODELS.map((model) => (
        <div
          key={model}
          className={model === "joyconPair" ? "tall" : undefined}
          style={{ opacity: model === active ? 1 : 0 }}
        >
          <ControllerArt variant={model} />
        </div>
      ))}
    </WaitingPad>
  );
}
