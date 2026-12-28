import { useEffect, useRef, useState } from "react";
import { FaBluetoothB, FaUsb } from "react-icons/fa";
import { AxesSVG } from "../../components/AxesSVG/AxesSVG";
import { ControllerArt } from "../ControllerArt/ControllerArt";
import { getXboxModel } from "../ControllerArt/getXboxModel";
import { MainPageInfo } from "../MainPageInfo/MainPageInfo";
import { AudioRecorder } from "../AudioRecorder/AudioRecorder";
import { getButtonLabel, getGamepadType } from "./gamepadLabels";
import { ButtonLabel } from "./ButtonLabel";
import { FullTestPromo } from "../FullTest/FullTestPromo";
import {
  TesterSection,
  InfoBar,
  GamepadId,
  TesterGrid,
  Column,
  Card,
  CardHeader,
  SmallButton,
  PrimaryButton,
  PadCard,
  PadGraphic,
  VariantSwitch,
  ButtonsGrid,
  ButtonTile,
  TriggerRow,
  HistoryBox,
  HistoryList,
  HistoryItem,
  CheckboxLabel,
  Hint,
  MobileInfo,
  LoaderBox,
  WaitingPad,
  ConnectInfo,
  ConnectionIcons,
} from "./MainGamepad.styles";

const HISTORY_LIMIT = 200;
import { isDesktopLinux } from "../../utils/os";

const XBOX_KEY = "xbox-drawing";

// Storage can be blocked in some browsers
const readXboxChoice = () => {
  try {
    return localStorage.getItem(XBOX_KEY);
  } catch {
    return null;
  }
};

const rumble = (playerNumber) => {
  const gamepad = navigator.getGamepads()[playerNumber];
  gamepad?.vibrationActuator?.playEffect("dual-rumble", {
    startDelay: 0,
    duration: 1000,
    weakMagnitude: 1.0,
    strongMagnitude: 1.0,
  });
};

// Impulse triggers (Xbox One and Series pads in Chrome and Edge)
const rumbleTriggers = (playerNumber) => {
  const gamepad = navigator.getGamepads()[playerNumber];
  gamepad?.vibrationActuator?.playEffect("trigger-rumble", {
    duration: 1000,
    leftTrigger: 1.0,
    rightTrigger: 1.0,
  });
};

export function MainGamepad({ playerNumber }) {
  // Snapshot of the connected gamepad, null when there is none
  const [pad, setPad] = useState(null);
  const [buttonHistory, setButtonHistory] = useState([]);
  const [infiniteVibration, setInfiniteVibration] = useState(false);
  const [xboxChoice, setXboxChoice] = useState(readXboxChoice);
  const historyRef = useRef(null);
  const pressedRef = useRef([]);
  const signatureRef = useRef("");

  // ------------------------------- GAMEPAD POLLING
  useEffect(() => {
    const interval = setInterval(() => {
      const gpad = navigator.getGamepads()[playerNumber];

      if (!gpad || !gpad.connected) {
        if (signatureRef.current !== "") {
          signatureRef.current = "";
          pressedRef.current = [];
          setPad(null);
          setButtonHistory([]);
        }
        return;
      }

      // Add a button only at the moment it goes from released to pressed
      const newPresses = [];
      gpad.buttons.forEach((button, index) => {
        if (button.pressed && !pressedRef.current[index]) {
          newPresses.push(index);
        }
        pressedRef.current[index] = button.pressed;
      });
      if (newPresses.length > 0) {
        setButtonHistory((prev) =>
          [...prev, ...newPresses].slice(-HISTORY_LIMIT),
        );
      }

      const buttons = gpad.buttons.map(({ pressed, value }) => ({
        pressed,
        value,
      }));
      const axes = [...gpad.axes];

      // Re-render only when something has changed
      const signature = JSON.stringify([gpad.id, buttons, axes]);
      if (signature !== signatureRef.current) {
        signatureRef.current = signature;
        const triggerRumble = Boolean(
          gpad.vibrationActuator?.effects?.includes("trigger-rumble"),
        );
        setPad({
          id: gpad.id,
          mapping: gpad.mapping,
          buttons,
          axes,
          triggerRumble,
        });
      }
    }, 16);

    return () => {
      clearInterval(interval);
      signatureRef.current = "";
    };
  }, [playerNumber]);

  // ------------------------------- BUTTON HISTORY
  useEffect(() => {
    if (historyRef.current) {
      historyRef.current.scrollTop = historyRef.current.scrollHeight;
    }
  }, [buttonHistory]);

  // ------------------------------- VIBRATION LOOP
  useEffect(() => {
    if (!infiniteVibration) return;
    const interval = setInterval(() => rumble(playerNumber), 1000);
    return () => clearInterval(interval);
  }, [infiniteVibration, playerNumber]);

  // ------------------------------- KEYBOARD SHORTCUTS
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "v") setInfiniteVibration((prev) => !prev);
      if (key === "h") setButtonHistory([]);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!pad) {
    return (
      <>
        <TesterSection>
          <MobileInfo />
          <LoaderBox>
            {/* As big as the drawing of a connected gamepad, so Chrome measures
                the loading time (LCP) now and not when a gamepad is connected */}
            <WaitingPad aria-hidden="true">
              {["ds5", "xseries", "ds4", "xone"].map((model) => (
                <div key={model}>
                  <ControllerArt variant={model} />
                </div>
              ))}
            </WaitingPad>
            <ConnectInfo />
            <ConnectionIcons>
              <FaUsb role="img" aria-label="USB" />
              <FaBluetoothB role="img" aria-label="Bluetooth" />
            </ConnectionIcons>
          </LoaderBox>
        </TesterSection>
        <MainPageInfo />
      </>
    );
  }

  const isPressed = (index) => Boolean(pad.buttons[index]?.pressed);
  const getValue = (index) => pad.buttons[index]?.value || 0;

  // Pick the graphic by brand, fall back to the number of buttons
  const type = getGamepadType(pad.id);
  const useXboxGraphic =
    type === "xbox" || (type === "generic" && pad.buttons.length === 17);
  const xboxModel = useXboxGraphic ? getXboxModel(pad.id) : null;
  const askXboxModel = useXboxGraphic && !xboxModel;

  let variant = /0ce6|dualsense/i.test(pad.id) ? "ds5" : "ds4";
  if (/0df2|dualsense edge/i.test(pad.id)) {
    variant = "edge";
  }
  if (useXboxGraphic) {
    variant = xboxModel || (xboxChoice === "xone" ? "xone" : "xseries");
  }

  const chooseXbox = (choice) => {
    setXboxChoice(choice);
    try {
      localStorage.setItem(XBOX_KEY, choice);
    } catch {
      // the choice just will not be remembered
    }
  };

  const [leftX = 0, leftY = 0, rightX = 0, rightY = 0] = pad.axes;

  return (
    <>
      <TesterSection>
        <MobileInfo />
        <InfoBar>
          {type === "playstation" ? <FullTestPromo /> : null}
          <GamepadId title={pad.id}>{pad.id}</GamepadId>
        </InfoBar>

        <TesterGrid>
          {/* ------------------------------- STICKS AND TRIGGERS */}
          <Column $area="left">
            <AxesSVG
              axes={pad.axes}
              l3Pressed={isPressed(10)}
              r3Pressed={isPressed(11)}
            />

            <Card $grow>
              <h2>Triggers</h2>
              {[6, 7].map((index) => (
                <TriggerRow key={index}>
                  <span>{getButtonLabel(index, pad)}</span>
                  <div>
                    <div style={{ width: `${getValue(index) * 100}%` }} />
                  </div>
                  <b>{getValue(index).toFixed(2)}</b>
                </TriggerRow>
              ))}
            </Card>
          </Column>

          {/* ------------------------------- GAMEPAD AND BUTTONS */}
          <PadCard>
            <PadGraphic>
              <ControllerArt
                variant={variant}
                leftX={leftX}
                leftY={leftY}
                rightX={rightX}
                rightY={rightY}
                l3Pressed={isPressed(10)}
                r3Pressed={isPressed(11)}
                lt={getValue(6)}
                rt={getValue(7)}
                lbPressed={isPressed(4)}
                rbPressed={isPressed(5)}
                APressed={isPressed(0)}
                BPressed={isPressed(1)}
                XPressed={isPressed(2)}
                YPressed={isPressed(3)}
                upPressed={isPressed(12)}
                downPressed={isPressed(13)}
                leftPressed={isPressed(14)}
                rightPressed={isPressed(15)}
                sharePressed={isPressed(8)}
                optionsPressed={isPressed(9)}
                logoPressed={isPressed(16)}
                touchbarPressed={isPressed(17)}
              />
            </PadGraphic>

            {askXboxModel ? (
              <VariantSwitch>
                Drawing:
                {[
                  ["xone", "Xbox One"],
                  ["xseries", "Xbox Series"],
                ].map(([value, label]) => (
                  <SmallButton
                    key={value}
                    $active={variant === value}
                    aria-pressed={variant === value}
                    onClick={() => chooseXbox(value)}
                  >
                    {label}
                  </SmallButton>
                ))}
              </VariantSwitch>
            ) : null}

            <ButtonsGrid>
              {pad.buttons.map((button, index) => (
                <ButtonTile key={index} $value={button.value}>
                  <b>
                    <ButtonLabel label={getButtonLabel(index, pad)} />
                  </b>
                  <small>B{index}</small>
                </ButtonTile>
              ))}
            </ButtonsGrid>
          </PadCard>

          {/* ------------------------------- HISTORY, VIBRATION, MICROPHONE */}
          <Column $area="right" $hideOnMobile>
            <Card $grow>
              <CardHeader>
                <h2>Button history</h2>
                <SmallButton onClick={() => setButtonHistory([])}>
                  Clear (H)
                </SmallButton>
              </CardHeader>
              <HistoryBox>
                <HistoryList ref={historyRef}>
                  {buttonHistory.map((buttonIndex, i) => (
                    <HistoryItem key={i}>
                      <ButtonLabel label={getButtonLabel(buttonIndex, pad)} />
                    </HistoryItem>
                  ))}
                </HistoryList>
              </HistoryBox>
            </Card>

            <Card>
              <h2>Vibration</h2>
              <PrimaryButton onClick={() => rumble(playerNumber)}>
                Vibrate once
              </PrimaryButton>
              {type === "xbox" && pad.triggerRumble ? (
                <PrimaryButton onClick={() => rumbleTriggers(playerNumber)}>
                  Trigger vibration
                </PrimaryButton>
              ) : null}
              <CheckboxLabel>
                <input
                  type="checkbox"
                  checked={infiniteVibration}
                  onChange={(e) => setInfiniteVibration(e.target.checked)}
                />
                Continuous (V)
              </CheckboxLabel>
              <Hint>PS5 on Windows: vibration needs a USB cable</Hint>
              {isDesktopLinux() && type === "xbox" && !pad.triggerRumble ? (
                <Hint>Linux: trigger vibration may not be available</Hint>
              ) : null}
            </Card>

            {/* Xbox, DualShock 4 and PS3 controllers have no microphone */}
            {type === "xbox" || (type === "playstation" && variant === "ds4") ? null : (
              <AudioRecorder />
            )}
          </Column>
        </TesterGrid>
      </TesterSection>
      <MainPageInfo />
    </>
  );
}
