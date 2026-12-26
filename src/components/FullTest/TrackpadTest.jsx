import { useEffect, useRef, useState } from "react";
import { Button, Canvas, Check, Row } from "./FullTest.styles";

const WIDTH = 1920;
const COLORS = ["#2563eb", "#dc2626"];

export function TrackpadTest({ controller, actions }) {
  const height = controller.model === "DS4" ? 943 : 1080;
  const canvasRef = useRef(null);
  const statsRef = useRef({ travel: 0, both: false, click: false, last: [null, null] });
  const [checks, setChecks] = useState({ move: false, both: false, click: false });
  const actionsRef = useRef(actions);
  actionsRef.current = actions;

  useEffect(() => {
    return controller.subscribe(({ touch, buttons }) => {
      const context = canvasRef.current?.getContext("2d");
      if (!context) return;
      const stats = statsRef.current;

      if (buttons.touchpad) stats.click = true;
      if (touch[0].active && touch[1].active) stats.both = true;

      touch.forEach((point, i) => {
        const last = stats.last[i];
        if (point.active && last && last.id === point.id) {
          stats.travel += Math.hypot(point.x - last.x, point.y - last.y);
          context.strokeStyle = COLORS[i];
          context.lineWidth = 8;
          context.beginPath();
          context.moveTo(last.x, last.y);
          context.lineTo(point.x, point.y);
          context.stroke();
        }
        stats.last[i] = point.active ? point : null;
      });

      const next = { move: stats.travel >= 500, both: stats.both, click: stats.click };
      setChecks((prev) =>
        prev.move === next.move && prev.both === next.both && prev.click === next.click
          ? prev
          : next,
      );
    });
  }, [controller]);

  const complete = checks.move && checks.both && checks.click;

  useEffect(() => {
    if (!complete) return undefined;
    const timeout = setTimeout(() => actionsRef.current.pass(), 1500);
    return () => clearTimeout(timeout);
  }, [complete]);

  const restart = () => {
    statsRef.current = { travel: 0, both: false, click: false, last: [null, null] };
    canvasRef.current.getContext("2d").clearRect(0, 0, WIDTH, height);
    setChecks({ move: false, both: false, click: false });
  };

  return (
    <>
      <p>
        Draw on the touchpad with one finger, touch it with two fingers at once
        and click it.
      </p>
      <Row>
        <Check $done={checks.move}>Movement</Check>
        <Check $done={checks.both}>Two fingers</Check>
        <Check $done={checks.click}>Click</Check>
      </Row>
      <Canvas
        ref={canvasRef}
        width={WIDTH}
        height={height}
        style={{ aspectRatio: `${WIDTH} / ${height}` }}
      />
      <Row>
        <Button onClick={restart}>Restart</Button>
      </Row>
    </>
  );
}
