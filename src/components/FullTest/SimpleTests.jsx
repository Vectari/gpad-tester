import { useCallback, useEffect, useRef, useState } from "react";
import { FaUsb, FaWaveSquare } from "react-icons/fa";
import {
  Button,
  Center,
  Dot,
  Dots,
  LightBar,
  Motor,
  Note,
  Row,
  TriggerGauge,
  TriggerGrid,
  TriggerPanel,
  Warning,
} from "./FullTest.styles";

// Output errors only mean that the controller was unplugged
const ignore = () => {};

export function UsbTest({ disconnects }) {
  const [startCount] = useState(disconnects);
  return (
    <>
      <p>Gently wiggle the USB cable and watch if the controller disconnects.</p>
      <Center>
        <FaUsb size={90} aria-hidden="true" />
      </Center>
      <Warning>Be gentle to avoid damaging the port.</Warning>
      <p>
        Disconnects during this test: <b>{disconnects - startCount}</b>
      </p>
    </>
  );
}

const PRESSES = 5;
// A press counts when the trigger goes past 75% and was released before
const PRESSED = 0.75;
const RELEASED = 0.15;
const TRIGGERS = [
  { side: "left", name: "L2" },
  { side: "right", name: "R2" },
];

export function TriggerTest({ controller, actions }) {
  // "auto" goes L2, then R2, then to the next test. "left" and "right" have no limit.
  const [mode, setMode] = useState("auto");
  const [travel, setTravel] = useState([0, 0]);
  const [counts, setCounts] = useState([0, 0]);
  const armedRef = useRef([false, false]);
  const buttonsRef = useRef(controller.buttons);
  const actionsRef = useRef(actions);
  actionsRef.current = actions;

  const complete = mode === "auto" && counts.every((count) => count >= PRESSES);
  const side = mode !== "auto" ? mode : counts[0] < PRESSES ? "left" : complete ? null : "right";
  const sideRef = useRef(side);
  sideRef.current = side;

  const choose = useCallback((next) => {
    armedRef.current = [false, false];
    setCounts([0, 0]);
    setMode(next);
  }, []);

  useEffect(
    () =>
      controller.subscribe(({ triggers, buttons }) => {
        setTravel(triggers);

        // D-pad: left = L2, right = R2, down = automatic test
        const previous = buttonsRef.current;
        buttonsRef.current = buttons;
        const pick = { left: "left", right: "right", down: "auto" };
        const key = Object.keys(pick).find((name) => buttons[name] && !previous[name]);
        if (key) choose(pick[key]);

        const index = sideRef.current === "left" ? 0 : sideRef.current === "right" ? 1 : -1;
        if (index < 0) return;
        if (triggers[index] <= RELEASED) {
          armedRef.current[index] = true;
        } else if (triggers[index] >= PRESSED && armedRef.current[index]) {
          armedRef.current[index] = false;
          setCounts((current) => current.map((count, i) => (i === index ? count + 1 : count)));
        }
      }),
    [controller, choose],
  );

  useEffect(() => {
    controller.setTriggerResistance(side).catch(ignore);
  }, [controller, side]);

  useEffect(() => {
    return () => {
      controller.setTriggerResistance(null).catch(ignore);
    };
  }, [controller]);

  useEffect(() => {
    if (!complete) return undefined;
    const timeout = setTimeout(() => actionsRef.current.pass(), 900);
    return () => clearTimeout(timeout);
  }, [complete]);

  return (
    <>
      <p>
        {mode === "auto"
          ? `Press L2 ${PRESSES} times, then R2 ${PRESSES} times. The test moves on by itself.`
          : `Free test: press ${mode === "left" ? "L2" : "R2"} as long as you like.`}
      </p>

      <TriggerGrid>
        {TRIGGERS.map((trigger, i) => {
          const done = mode === "auto" && counts[i] >= PRESSES;
          return (
            <TriggerPanel key={trigger.name} $active={side === trigger.side} $done={done}>
              <b>{trigger.name}</b>
              <TriggerGauge $active={side === trigger.side}>
                <div>
                  <div style={{ height: `${travel[i] * 100}%` }} />
                </div>
                {Math.round(travel[i] * 100)}%
              </TriggerGauge>
              {mode === "auto" ? (
                <Dots aria-label={`${Math.min(counts[i], PRESSES)} of ${PRESSES} presses`}>
                  {Array.from({ length: PRESSES }, (_, dot) => (
                    <Dot key={dot} $on={dot < counts[i]} />
                  ))}
                </Dots>
              ) : (
                <small>Presses: {counts[i]}</small>
              )}
              <small>
                {done ? "Done" : side === trigger.side ? "Resistance on" : "Resistance off"}
              </small>
            </TriggerPanel>
          );
        })}
      </TriggerGrid>

      <Row style={{ justifyContent: "center" }}>
        {[
          ["auto", `Auto ${PRESSES} + ${PRESSES}`],
          ["left", "L2 only"],
          ["right", "R2 only"],
        ].map(([value, label]) => (
          <Button
            key={value}
            $primary={mode === value}
            aria-pressed={mode === value}
            onClick={() => choose(value)}
          >
            {label}
          </Button>
        ))}
      </Row>
      <Note style={{ textAlign: "center" }}>D-pad: ← L2 only, → R2 only, ↓ auto.</Note>
    </>
  );
}

export function VibrationTest({ controller }) {
  const timersRef = useRef([]);
  const [motors, setMotors] = useState([0, 0]);

  const run = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    const step = (left, right, delay) =>
      setTimeout(() => {
        setMotors([left, right]);
        controller.setVibration(left, right).catch(ignore);
      }, delay);
    timersRef.current = [step(255, 0, 0), step(0, 0, 500), step(0, 255, 1000), step(0, 0, 1500)];
  }, [controller]);

  useEffect(() => {
    run();
    return () => {
      timersRef.current.forEach(clearTimeout);
      controller.setVibration(0, 0).catch(ignore);
    };
  }, [controller, run]);

  return (
    <>
      <p>First the heavy motor (left) vibrates, then the light one (right).</p>
      <Center>
        <Motor $active={motors[0] > 0}>
          <FaWaveSquare aria-hidden="true" />
          Left motor
        </Motor>
        <Motor $active={motors[1] > 0}>
          <FaWaveSquare aria-hidden="true" />
          Right motor
        </Motor>
      </Center>
      <Row>
        <Button onClick={run}>Repeat</Button>
      </Row>
    </>
  );
}

const COLORS = [
  [255, 0, 0],
  [0, 255, 0],
  [0, 0, 255],
];
const PLAYER_PATTERNS = [0b10001, 0b01010, 0b00100, 0b01010, 0b10001, 0b11111, 0, 0b11111, 0];

export function LightsTest({ controller }) {
  const [preview, setPreview] = useState({ color: COLORS[0], pattern: 0 });

  useEffect(() => {
    let step = 0;
    controller.setMuteLed(2).catch(ignore);
    const interval = setInterval(async () => {
      const color = COLORS[Math.floor(step / PLAYER_PATTERNS.length) % COLORS.length];
      const pattern = PLAYER_PATTERNS[step % PLAYER_PATTERNS.length];
      step += 1;
      setPreview({ color, pattern });
      try {
        await controller.setLightbar(...color);
        await controller.setPlayerLights(pattern);
      } catch {
        clearInterval(interval);
      }
    }, 200);

    return () => {
      clearInterval(interval);
      controller.resetLights().catch(ignore);
    };
  }, [controller]);

  const isDS4 = controller.model === "DS4";

  return (
    <>
      <p>
        {isDS4
          ? "Watch the light bar change between red, green and blue."
          : "Watch the light bar change colors, the player lights move and the mute button pulse."}
      </p>
      <Center style={{ flexDirection: "column", gap: 14 }}>
        <LightBar style={{ backgroundColor: `rgb(${preview.color})` }} />
        {isDS4 ? null : (
          <Dots>
            {[0, 1, 2, 3, 4].map((i) => (
              <Dot key={i} $on={preview.pattern & (1 << i)} />
            ))}
          </Dots>
        )}
        <Note>Your controller should show the same as this preview.</Note>
      </Center>
    </>
  );
}

// DualShock 4 has no built-in test tone, so we play one through its audio device
async function playBrowserTone() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  stream.getTracks().forEach((track) => track.stop());
  const devices = await navigator.mediaDevices.enumerateDevices();
  const output = devices.find(
    (device) => device.kind === "audiooutput" && /wireless controller|dualshock/i.test(device.label),
  );
  if (!output) throw new Error("The audio device of the controller was not found.");

  const context = new AudioContext();
  await context.setSinkId(output.deviceId);
  const oscillator = context.createOscillator();
  oscillator.frequency.value = 880;
  oscillator.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.8);
  oscillator.onended = () => context.close();
}

export function ToneTest({ controller, target }) {
  const [error, setError] = useState("");
  const timerRef = useRef(null);
  const isDS4 = controller.model === "DS4";

  const play = useCallback(async () => {
    setError("");
    try {
      if (controller.model === "DS4") {
        await playBrowserTone();
        return;
      }
      clearTimeout(timerRef.current);
      await controller.playTone(target);
      timerRef.current = setTimeout(() => controller.stopTone().catch(ignore), 500);
    } catch (e) {
      setError(e.message);
    }
  }, [controller, target]);

  // R1 plays the tone, so there is no need to reach for the mouse
  useEffect(() => {
    let held = controller.buttons.r1;
    return controller.subscribe(({ buttons }) => {
      if (buttons.r1 && !held) play();
      held = buttons.r1;
    });
  }, [controller, play]);

  useEffect(() => {
    if (target === "speaker") play();
    return () => {
      clearTimeout(timerRef.current);
      if (controller.model !== "DS4") controller.stopTone().catch(ignore);
    };
  }, [controller, target, play]);

  return (
    <>
      <p>
        {target === "speaker"
          ? "Listen for a tone from the speaker of the controller."
          : "Plug headphones into the controller, then play the tone and listen."}
      </p>
      {error ? <Warning>{error}</Warning> : null}
      <Row>
        <Button onClick={play}>Play tone (R1)</Button>
      </Row>
      {isDS4 ? (
        <>
          <Note>DualShock 4 asks for microphone access to find its audio device.</Note>
          <Note>The built-in speaker of the DualShock 4 cannot be tested in the browser.</Note>
        </>
      ) : null}
    </>
  );
}
