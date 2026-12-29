import { useEffect, useState } from "react";
import { Note } from "./FullTest.styles";

const STATES = {
  charging: "charging",
  full: "fully charged",
  discharging: "not charging",
};

// Battery level, charging state and (DualSense only) voltage
export function BatteryInfo({ controller }) {
  const [battery, setBattery] = useState(null);
  const [voltage, setVoltage] = useState(null);

  useEffect(
    () =>
      controller.subscribe(({ battery: next }) =>
        // Reports arrive many times a second, render only when something changes
        setBattery((previous) =>
          previous?.percent === next.percent && previous?.state === next.state
            ? previous
            : next,
        ),
      ),
    [controller],
  );

  useEffect(() => {
    let timer;
    let stopped = false;
    const read = async () => {
      try {
        const volts = await controller.readVoltage();
        if (volts && !stopped) setVoltage(volts);
      } catch {
        // the controller has just been unplugged or does not support it
      }
      if (!stopped) timer = setTimeout(read, 3000);
    };
    read();
    return () => {
      stopped = true;
      clearTimeout(timer);
      setVoltage(null);
    };
  }, [controller]);

  if (!battery) return null;

  return (
    <Note>
      {battery.state === "error"
        ? "Battery: charging error"
        : `Battery: about ${battery.percent}%, ${STATES[battery.state]}`}
      {voltage ? ` · ${voltage.toFixed(2)} V` : ""}
    </Note>
  );
}
