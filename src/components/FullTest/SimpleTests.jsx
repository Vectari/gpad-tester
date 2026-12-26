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

export function TriggerTest({ controller }) {
  const [side, setSide] = useState("left");
  const [travel, setTravel] = useState([0, 0]);

  useEffect(() => controller.subscribe(({ triggers }) => setTravel(triggers)), [controller]);

  useEffect(() => {
    controller.setTriggerResistance(side).catch(ignore);
  }, [controller, side]);

  useEffect(() => {
    return () => {
      controller.setTriggerResistance(null).catch(ignore);
    };
  }, [controller]);

  return (
    <>
      <p>
        One trigger at a time gets a strong resistance. Press L2, then switch to
        R2 and press it.
      </p>
      <Center>
        {["L2", "R2"].map((name, i) => (
          <TriggerGauge key={name} $active={side === (i === 0 ? "left" : "right")}>
            <div>
              <div style={{ height: `${travel[i] * 100}%` }} />
            </div>
            {name}
          </TriggerGauge>
        ))}
      </Center>
      <Row>
        <Button $primary={side === "left"} onClick={() => setSide("left")}>
          L2
        </Button>
        <Button $primary={side === "right"} onClick={() => setSide("right")}>
          R2
        </Button>
      </Row>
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
        <Button onClick={play}>Play tone</Button>
      </Row>
      {isDS4 ? <Note>DualShock 4 asks for microphone access to find its audio device.</Note> : null}
    </>
  );
}
