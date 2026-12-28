import { useEffect, useRef, useState } from "react";
import { Button, Check, Meter, Note, Row, Warning } from "./FullTest.styles";

const CONTROLLER_MIC = /dualsense|wireless controller/i;

export function MicrophoneTest({ controller }) {
  const [status, setStatus] = useState("idle"); // idle, listening, recording
  const [deviceName, setDeviceName] = useState("");
  const [level, setLevel] = useState(0);
  const [heard, setHeard] = useState(false);
  const [audioURL, setAudioURL] = useState("");
  const [error, setError] = useState("");
  const resourcesRef = useRef({});

  // Release the microphone when the test is closed
  useEffect(() => {
    const resources = resourcesRef.current;
    resources.closed = false;
    return () => {
      resources.closed = true;
      clearInterval(resources.interval);
      clearTimeout(resources.timeout);
      resources.stream?.getTracks().forEach((track) => track.stop());
      resources.audioContext?.close();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (audioURL) URL.revokeObjectURL(audioURL);
    };
  }, [audioURL]);

  // Ask for permission, then switch to the microphone of the controller
  const openMicrophone = async () => {
    const processing = { echoCancellation: false, noiseSuppression: false, autoGainControl: false };
    let stream = await navigator.mediaDevices.getUserMedia({ audio: processing });
    const devices = await navigator.mediaDevices.enumerateDevices();
    const match = devices.find(
      (device) => device.kind === "audioinput" && CONTROLLER_MIC.test(device.label),
    );
    if (match) {
      stream.getTracks().forEach((track) => track.stop());
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { ...processing, deviceId: { exact: match.deviceId } },
      });
    }
    return stream;
  };

  const start = async () => {
    const resources = resourcesRef.current;
    if (resources.starting) return;
    resources.starting = true;
    setError("");
    try {
      const stream = await openMicrophone();
      if (resources.closed) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      const audioContext = new AudioContext();
      // Without a click the browser may keep the audio paused after a reload
      const resume = () => audioContext.state === "suspended" && audioContext.resume();
      resume();
      window.addEventListener("pointerdown", resume, { once: true });
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      audioContext.createMediaStreamSource(stream).connect(analyser);
      const values = new Uint8Array(analyser.frequencyBinCount);

      resources.stream = stream;
      resources.audioContext = audioContext;
      resources.interval = setInterval(() => {
        analyser.getByteFrequencyData(values);
        const average = values.reduce((sum, v) => sum + v, 0) / values.length;
        const percent = Math.min(100, (average / 255) * 100);
        setLevel(percent);
        if (percent > 30) setHeard(true);
      }, 60);

      setDeviceName(stream.getAudioTracks()[0].label);
      setStatus("listening");
    } catch {
      setError("The microphone could not be opened. Allow access and try again.");
    } finally {
      resources.starting = false;
    }
  };

  const record = () => {
    const resources = resourcesRef.current;
    const chunks = [];
    const recorder = new MediaRecorder(resources.stream);
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = () => {
      clearTimeout(resources.timeout);
      if (resources.closed) return;
      setAudioURL(URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType })));
      setStatus("listening");
    };
    resources.recorder = recorder;
    recorder.start();
    resources.timeout = setTimeout(() => recorder.stop(), 30000);
    setStatus("recording");
  };

  // R1 does the next step: start the microphone, record, stop recording
  const nextRef = useRef(null);
  nextRef.current = () => {
    if (status === "idle") start();
    else if (status === "recording") resourcesRef.current.recorder.stop();
    else record();
  };

  useEffect(() => {
    let held = controller.buttons.r1;
    return controller.subscribe(({ buttons }) => {
      if (buttons.r1 && !held) nextRef.current();
      held = buttons.r1;
    });
  }, [controller]);

  return (
    <>
      <p>Speak or blow gently into the microphone of the controller.</p>
      {error ? <Warning>{error}</Warning> : null}
      {status === "idle" ? (
        <Row>
          <Button onClick={start}>Start microphone (R1)</Button>
        </Row>
      ) : (
        <>
          <Note>Input: {deviceName}</Note>
          <Meter>
            <div style={{ width: `${level}%` }} />
          </Meter>
          <Row>
            <Check $done={heard}>Sound detected</Check>
            {status === "recording" ? (
              <Button onClick={() => resourcesRef.current.recorder.stop()}>
                Stop recording (R1)
              </Button>
            ) : (
              <Button onClick={record}>Record, max 30 s (R1)</Button>
            )}
          </Row>
          {audioURL ? <audio controls src={audioURL} /> : null}
        </>
      )}
    </>
  );
}
