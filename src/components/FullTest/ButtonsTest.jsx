import { useEffect, useRef, useState } from "react";
import { ButtonLabel } from "../MainGamepad/ButtonLabel";
import { Button, Note, Row, Tile, Tiles } from "./FullTest.styles";

// [name, label, presses needed]
const buttonList = (model) => {
  const list = [
    ["cross", "✕", 3], ["circle", "○", 3], ["square", "□", 3], ["triangle", "△", 3],
    ["up", "↑", 3], ["down", "↓", 3], ["left", "←", 3], ["right", "→", 3],
    ["l1", "L1", 3], ["r1", "R1", 3], ["l2", "L2", 3], ["r2", "R2", 3],
    ["l3", "L3", 1], ["r3", "R3", 1],
    ["create", model === "DS4" ? "Share" : "Create", 1],
    ["options", "Options", 1], ["ps", "PS", 1], ["touchpad", "Touch", 1],
  ];
  if (model !== "DS4") list.push(["mute", "Mute", 1]);
  if (model === "EDGE") {
    list.push(["fnLeft", "Fn L", 1], ["fnRight", "Fn R", 1]);
    list.push(["paddleLeft", "Back L", 1], ["paddleRight", "Back R", 1]);
  }
  return list;
};

const LONG_PRESS = { square: "pass", cross: "fail", triangle: "back", circle: "skip" };
const LONG_PRESS_MS = 800;

export function ButtonsTest({ controller, actions }) {
  const buttons = buttonList(controller.model);
  const [counts, setCounts] = useState({});
  const [pressed, setPressed] = useState({});
  const previousRef = useRef(controller.buttons);
  const timersRef = useRef({});
  const actionsRef = useRef(actions);
  actionsRef.current = actions;

  useEffect(() => {
    const timers = timersRef.current;
    const unsubscribe = controller.subscribe((sample) => {
      const previous = previousRef.current;
      const changed = Object.keys(sample.buttons).filter(
        (name) => sample.buttons[name] !== Boolean(previous[name]),
      );
      previousRef.current = sample.buttons;
      if (changed.length === 0) return;

      setPressed(sample.buttons);
      changed.forEach((name) => {
        if (sample.buttons[name]) {
          setCounts((c) => ({ ...c, [name]: (c[name] || 0) + 1 }));
          if (LONG_PRESS[name]) {
            timers[name] = setTimeout(
              () => actionsRef.current[LONG_PRESS[name]](),
              LONG_PRESS_MS,
            );
          }
        } else {
          clearTimeout(timers[name]);
        }
      });
    });

    return () => {
      unsubscribe();
      Object.values(timers).forEach(clearTimeout);
    };
  }, [controller]);

  const complete = buttons.every(([name, , needed]) => (counts[name] || 0) >= needed);

  useEffect(() => {
    if (!complete) return undefined;
    const timeout = setTimeout(() => actionsRef.current.pass(), 700);
    return () => clearTimeout(timeout);
  }, [complete]);

  const getState = (name, needed) => {
    if (pressed[name]) return "pressed";
    const count = counts[name] || 0;
    if (count >= needed) return "done";
    return count > 0 ? "partial" : "idle";
  };

  return (
    <>
      <p>
        Press every button until its tile turns green. Sticks, D-pad, face and
        shoulder buttons need three presses.
      </p>
      <Tiles>
        {buttons.map(([name, label, needed]) => (
          <Tile key={name} $state={getState(name, needed)}>
            <span>
              <ButtonLabel label={label} />
            </span>
            <small>
              {Math.min(counts[name] || 0, needed)}/{needed}
            </small>
          </Tile>
        ))}
      </Tiles>
      <Note>
        On the controller, hold a button for a moment: □ pass, ✕ fail, △ back,
        ○ skip.
      </Note>
      <Row>
        <Button onClick={() => setCounts({})}>Restart</Button>
      </Row>
    </>
  );
}
