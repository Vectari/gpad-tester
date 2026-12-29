import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowsAltV,
  FaCheckCircle,
  FaCompass,
  FaGamepad,
  FaHandPointer,
  FaHeadphones,
  FaLightbulb,
  FaMicrophone,
  FaTimesCircle,
  FaUsb,
  FaVolumeUp,
  FaWaveSquare,
} from "react-icons/fa";
import { isWebHidSupported, useSonyController } from "./useSonyController";
import { ButtonsTest } from "./ButtonsTest";
import { isDesktopLinux } from "../../utils/os";
import { TrackpadTest } from "./TrackpadTest";
import { MotionTest } from "./MotionTest";
import { MicrophoneTest } from "./MicrophoneTest";
import { CopyResult } from "./CopyResult";
import { BatteryInfo } from "./BatteryInfo";
import { LightsTest, ToneTest, TriggerTest, UsbTest, VibrationTest } from "./SimpleTests";
import {
  Page,
  Content,
  Card,
  Layout,
  StepList,
  Step,
  Row,
  Button,
  Note,
  Warning,
  Progress,
  Meter,
  Header,
  IconBadge,
  Center,
  SummaryGrid,
  SummaryTile,
} from "./FullTest.styles";

const ALL = ["DS4", "DS5", "EDGE"];
const DUALSENSE = ["DS5", "EDGE"];

const TESTS = [
  { id: "usb", name: "USB port", Icon: FaUsb, models: ALL, render: (p) => <UsbTest {...p} /> },
  { id: "buttons", name: "Buttons", Icon: FaGamepad, models: ALL, render: (p) => <ButtonsTest {...p} /> },
  { id: "touchpad", name: "Touchpad", Icon: FaHandPointer, models: ALL, render: (p) => <TrackpadTest {...p} /> },
  { id: "motion", name: "Motion sensors", Icon: FaCompass, models: ALL, render: (p) => <MotionTest {...p} /> },
  { id: "triggers", name: "Adaptive triggers", Icon: FaArrowsAltV, models: DUALSENSE, render: (p) => <TriggerTest {...p} /> },
  { id: "vibration", name: "Vibration", Icon: FaWaveSquare, models: ALL, render: (p) => <VibrationTest {...p} /> },
  { id: "lights", name: "Lights", Icon: FaLightbulb, models: ALL, render: (p) => <LightsTest {...p} /> },
  { id: "speaker", name: "Speaker", Icon: FaVolumeUp, models: DUALSENSE, render: (p) => <ToneTest {...p} target="speaker" /> },
  { id: "headphones", name: "Headphone jack", Icon: FaHeadphones, models: ALL, render: (p) => <ToneTest {...p} target="headphones" /> },
  { id: "microphone", name: "Microphone", Icon: FaMicrophone, models: DUALSENSE, render: (p) => <MicrophoneTest {...p} /> },
];

const FACE_ACTIONS = { square: "pass", cross: "fail", circle: "skip", triangle: "back" };

export function FullTest() {
  const { controller, error, disconnects, connect } = useSonyController();
  const [results, setResults] = useState({});
  const [activeId, setActiveId] = useState("usb");
  const [run, setRun] = useState(0);
  const [batteryLow, setBatteryLow] = useState(false);

  const tests = TESTS.filter((test) => !controller || test.models.includes(controller.model));
  const activeIndex = tests.findIndex((test) => test.id === activeId);
  const active = tests[activeIndex];
  const done = tests.filter((test) => results[test.id]);
  const passed = done.filter((test) => results[test.id] === "passed").length;

  const goTo = (index) => setActiveId(tests[index]?.id ?? "summary");
  const finish = (result) => {
    setResults((prev) => ({ ...prev, [active.id]: result }));
    goTo(activeIndex + 1);
  };
  const actions = {
    pass: () => active && finish("passed"),
    fail: () => active && finish("failed"),
    skip: () => active && goTo(activeIndex + 1),
    back: () => goTo(active ? Math.max(0, activeIndex - 1) : tests.length - 1),
  };
  const actionsRef = useRef(actions);
  actionsRef.current = actions;
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;

  // Controller buttons steer the test. The buttons test handles them itself.
  useEffect(() => {
    if (!controller) return undefined;
    let previous = controller.buttons;
    let lockedUntil = 0;
    return controller.subscribe((sample) => {
      setBatteryLow(sample.batteryLow);
      const name = Object.keys(FACE_ACTIONS).find(
        (button) => sample.buttons[button] && !previous[button],
      );
      previous = sample.buttons;
      if (!name || activeIdRef.current === "buttons" || performance.now() < lockedUntil) return;
      lockedUntil = performance.now() + 750;
      actionsRef.current[FACE_ACTIONS[name]]();
    });
  }, [controller]);

  const restart = () => {
    setResults({});
    setActiveId("usb");
    setRun((n) => n + 1);
  };

  return (
    <Page>
      <Content>
        <h1>PS5 &amp; PS4 Controller Test – Full Hardware Check</h1>
        {!isWebHidSupported() ? (
          <Card>
            <Warning>
              This test needs WebHID. Open the page in Google Chrome or Microsoft
              Edge on a computer.
            </Warning>
          </Card>
        ) : !controller ? (
          <Card>
            <Center>
              <FaUsb size={56} aria-hidden="true" />
              <FaGamepad size={90} aria-hidden="true" />
            </Center>
            <p>
              Connect a DualSense, DualSense Edge or DualShock 4 with a{" "}
              <b>USB cable</b>, press the button and choose your controller from
              the list.
            </p>
            {error ? (
              <Warning>
                {isDesktopLinux()
                  ? "The controller could not be opened on Linux. This test is supported on Windows in Google Chrome or Microsoft Edge."
                  : error}
              </Warning>
            ) : null}
            {isDesktopLinux() ? (
              <Note>
                Linux: this test is supported on Windows in Chrome or Edge. Linux usually blocks
                access to the controller,{" "}
                <Link to="/guides/gamepad-tester-windows-vs-linux">you can try to allow it</Link>.
              </Note>
            ) : null}
            <Row>
              <Button $primary onClick={connect}>
                Connect controller
              </Button>
            </Row>
            <Note>Close Steam and other programs that use the controller.</Note>
          </Card>
        ) : (
          <>
            {batteryLow ? (
              <Warning>The battery is almost empty. Some tests may fail.</Warning>
            ) : null}
            <Progress>
              <Meter>
                <div style={{ width: `${(done.length / tests.length) * 100}%` }} />
              </Meter>
              {done.length} of {tests.length} done
            </Progress>
            <Layout>
              <Card>
                <b>{controller.name}</b>
                <BatteryInfo controller={controller} />
                <StepList>
                  {tests.map((test) => (
                    <li key={test.id}>
                      <Step
                        $active={test.id === activeId}
                        $result={results[test.id]}
                        onClick={() => setActiveId(test.id)}
                      >
                        <span>
                          <test.Icon aria-hidden="true" />
                        </span>
                        {test.name}
                        <span>
                          {results[test.id] === "passed" ? (
                            <FaCheckCircle role="img" aria-label="Passed" />
                          ) : null}
                          {results[test.id] === "failed" ? (
                            <FaTimesCircle role="img" aria-label="Failed" />
                          ) : null}
                        </span>
                      </Step>
                    </li>
                  ))}
                </StepList>
                <Row>
                  <Button onClick={restart}>Start over</Button>
                </Row>
              </Card>

              {active ? (
                <Card key={`${active.id}-${run}`}>
                  <Header>
                    <IconBadge>
                      <active.Icon aria-hidden="true" />
                    </IconBadge>
                    <div>
                      <h2>{active.name}</h2>
                      <small>
                        Step {activeIndex + 1} of {tests.length}
                      </small>
                    </div>
                  </Header>
                  {active.render({ controller, actions, disconnects })}
                  <Row>
                    <Button $primary onClick={actions.pass}>
                      Pass
                    </Button>
                    <Button onClick={actions.fail}>Fail</Button>
                    <Button onClick={actions.skip}>Skip</Button>
                    <Button onClick={actions.back} disabled={activeIndex === 0}>
                      Back
                    </Button>
                  </Row>
                  {active.id !== "buttons" ? (
                    <Note>On the controller: □ pass, ✕ fail, ○ skip, △ back.</Note>
                  ) : null}
                </Card>
              ) : (
                <Card>
                  <h2>Summary</h2>
                  <p>
                    {passed} passed, {done.length - passed} failed,{" "}
                    {tests.length - done.length} not tested.
                  </p>
                  <SummaryGrid>
                    {tests.map((test) => (
                      <SummaryTile key={test.id} $result={results[test.id] || "none"}>
                        <test.Icon aria-hidden="true" />
                        <b>{test.name}</b>
                        {results[test.id] || "not tested"}
                      </SummaryTile>
                    ))}
                  </SummaryGrid>
                  <Row>
                    <Button $primary onClick={restart}>
                      Test again
                    </Button>
                    <CopyResult name={controller.name} tests={tests} results={results} />
                  </Row>
                </Card>
              )}
            </Layout>
          </>
        )}

        <Card>
          <h2>What does this test check?</h2>
          <p>
            It goes through the hardware of a PlayStation controller one part at
            a time: USB port, buttons, touchpad, gyroscope and accelerometer,
            adaptive triggers, vibration motors, light bar, speaker, headphone
            jack and microphone. Use it before buying a used controller or after
            a repair.
          </p>
          <p>
            For analog sticks and stick drift use the{" "}
            <Link to="/">gamepad tester</Link>. To correct the stick center and
            range, see <Link to="/calibration">calibration</Link>.
          </p>
          <h2>How to use it</h2>
          <p>
            Each part gets its own step. Mark it as passed or failed with the
            mouse or with the controller: □ pass, ✕ fail, ○ skip, △ back. In the
            button test hold one of them instead of pressing it. At the end you
            get a summary, which you can copy and keep as a note of a purchase or
            a repair.
          </p>
          <p>
            DualShock 4 has no adaptive triggers and no microphone, and its
            built-in speaker cannot be tested in the browser, so these steps are
            not shown for it.
          </p>

          <h2>Something failed on a DualSense?</h2>
          <p>
            <Link to="/guides/ps5-controller-buttons-not-working">
              Buttons not working
            </Link>
            {" · "}
            <Link to="/guides/ps5-controller-usb-c-diode-test">
              USB-C port diode test
            </Link>
            {" · "}
            <Link to="/guides/ps5-controller-usb-c-replacement">
              USB-C port replacement
            </Link>
          </p>
          <Note>
            Nothing is saved on the controller. Controller communication is based
            on{" "}
            <a
              href="https://github.com/dualshock-tools/dualshock-tools.github.io"
              target="_blank"
              rel="noreferrer"
            >
              dualshock-tools
            </a>{" "}
            (MIT License © 2024 the_al).
          </Note>
        </Card>
      </Content>
    </Page>
  );
}
