import { useEffect, useState } from "react";
import styled from "styled-components";
import { Theme } from "../../styles/Theme";
import {
  Card,
  CardHeader,
  SmallButton,
} from "../MainGamepad/MainGamepad.styles";

const MAX_POINTS = 300;
const RADIUS = 75;
const AXES_LABELS = ["Left X", "Left Y", "Right X", "Right Y"];

const Sticks = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;

  svg {
    width: 100%;
    max-width: 148px;
    height: auto;
  }
`;

// Two columns: left stick values on the left, right stick values on the right
const Values = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, auto);
  grid-auto-flow: column;
  gap: 4px 24px;
  font-size: 0.85rem;
  color: #5b616b;

  div {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }

  b {
    font-size: 1.15rem;
    font-variant-numeric: tabular-nums;
  }
`;

// green: healthy, orange: warning, default: stick is moved
const getColor = (value) => {
  if (value <= 0.07) return Theme.connected;
  if (value <= 0.15) return "#b45309";
  return "#1c1f23";
};

function Stick({ name, x, y, pressed, path }) {
  const d = path
    .map(([px, py], i) => `${i === 0 ? "M" : "L"}${px},${py}`)
    .join(" ");

  return (
    <svg viewBox="-80 -80 160 160" role="img" aria-label={name}>
      <circle
        r={RADIUS}
        fill="#fafafa"
        stroke="#80868f"
        strokeWidth={pressed ? 5 : 1}
      />
      <path
        d={`M${-RADIUS} 0H${RADIUS}M0 ${-RADIUS}V${RADIUS}`}
        stroke="#d0d4da"
      />
      {/* path for circularity test */}
      <path d={d} fill="none" stroke="rgb(253, 165, 33)" strokeWidth="2" />
      <line x1="0" y1="0" x2={x * RADIUS} y2={y * RADIUS} stroke="black" />
      <circle cx={x * RADIUS} cy={y * RADIUS} r="5" fill="black" />
    </svg>
  );
}

// "only" is "left" or "right" for a controller with a single stick
export function AxesSVG({ axes, l3Pressed, r3Pressed, only }) {
  const [leftX = 0, leftY = 0, rightX = 0, rightY = 0] = axes;
  const [leftPath, setLeftPath] = useState([]);
  const [rightPath, setRightPath] = useState([]);

  useEffect(() => {
    setLeftPath((prev) =>
      [...prev, [leftX * RADIUS, leftY * RADIUS]].slice(-MAX_POINTS),
    );
    setRightPath((prev) =>
      [...prev, [rightX * RADIUS, rightY * RADIUS]].slice(-MAX_POINTS),
    );
  }, [leftX, leftY, rightX, rightY]);

  const clearPaths = () => {
    setLeftPath([]);
    setRightPath([]);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.toLowerCase() === "p") clearPaths();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <Card>
      <CardHeader>
        <h2>{only ? "Analog stick" : "Analog sticks"}</h2>
        <SmallButton onClick={clearPaths}>Clear paths (P)</SmallButton>
      </CardHeader>

      <Sticks>
        <Stick
          name={only === "right" ? "Right stick" : "Left stick"}
          x={leftX}
          y={leftY}
          pressed={l3Pressed}
          path={leftPath}
        />
        {only ? null : (
          <Stick
            name="Right stick"
            x={rightX}
            y={rightY}
            pressed={r3Pressed}
            path={rightPath}
          />
        )}
      </Sticks>

      <Values>
        {axes.map((axis, i) => {
          const value = Math.abs(axis).toFixed(3);
          return (
            <div key={i}>
              {AXES_LABELS[only === "right" ? i + 2 : i] || `Axis ${i}`}
              <b style={{ color: getColor(Number(value)) }}>{value}</b>
            </div>
          );
        })}
      </Values>
    </Card>
  );
}
