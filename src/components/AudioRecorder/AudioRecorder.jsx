import { useRef, useState } from "react";
import styled from "styled-components";
import { Theme } from "../../styles/Theme";
import {
  Card,
  PrimaryButton,
  SmallButton,
  Hint,
} from "../MainGamepad/MainGamepad.styles";

const Recording = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  color: ${Theme.disconnected};

  &::before {
    content: "";
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: ${Theme.disconnected};
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 8px;
`;

const Player = styled.audio`
  width: 100%;
  height: 36px;
`;

export function AudioRecorder() {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const mediaRecorder = useRef(null);
  const chunks = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);

      mediaRecorder.current.ondataavailable = (e) => {
        chunks.current.push(e.data);
      };

      mediaRecorder.current.onstop = () => {
        const blob = new Blob(chunks.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        chunks.current = [];
        // Release the microphone after recording
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.current.start();
      setRecording(true);

      setTimeout(() => {
        if (mediaRecorder.current?.state === "recording") {
          stopRecording();
        }
      }, 20000);
    } catch (error) {
      console.error("Error accessing microphone:", error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && mediaRecorder.current.state === "recording") {
      mediaRecorder.current.stop();
      setRecording(false);
    }
  };

  const deleteRecording = () => {
    setAudioURL(null);
  };

  const openInNewTab = () => {
    if (audioURL) {
      window.open(audioURL, "_blank");
    }
  };

  return (
    <Card>
      <h2>Microphone</h2>

      {!recording && !audioURL && (
        <PrimaryButton onClick={startRecording}>Record a sample</PrimaryButton>
      )}

      {recording && (
        <>
          <Recording>Recording...</Recording>
          <PrimaryButton onClick={stopRecording}>Stop</PrimaryButton>
        </>
      )}

      {audioURL && (
        <>
          <Player controls src={audioURL} />
          <Actions>
            <SmallButton onClick={deleteRecording}>Delete</SmallButton>
            <SmallButton onClick={openInNewTab}>Open in new tab</SmallButton>
          </Actions>
          <Hint>
            To listen, connect headphones to the gamepad. Without headphones,
            open the audio in a new tab before unplugging the gamepad.
          </Hint>
        </>
      )}

      {!audioURL && <Hint>If your controller supports it</Hint>}
    </Card>
  );
}
