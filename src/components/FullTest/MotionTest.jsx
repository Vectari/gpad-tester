import { useEffect, useRef, useState } from "react";
import { Check, Meter, Row, Button, SensorGrid, Note } from "./FullTest.styles";

const AXES = ["x", "y", "z"];
const GYRO_NAMES = { x: "Pitch", y: "Yaw", z: "Roll" };
const STILL_SAMPLES = 50;

const emptyStats = () => ({
  gyroPeak: { x: 0, y: 0, z: 0 },
  min: { x: Infinity, y: Infinity, z: Infinity },
  max: { x: -Infinity, y: -Infinity, z: -Infinity },
  gravity: false,
  still: [],
  bias: { x: 0, y: 0, z: 0 },
});

export function MotionTest({ controller, actions }) {
  const statsRef = useRef(emptyStats());
  const latestRef = useRef(null);
  const [view, setView] = useState(null);
  const actionsRef = useRef(actions);
  actionsRef.current = actions;

  useEffect(() => {
    const unsubscribe = controller.subscribe(({ imu }) => {
      const stats = statsRef.current;

      // Zero the gyroscope while the controller is not moving
      stats.still.push(imu.gyro);
      if (stats.still.length > STILL_SAMPLES) stats.still.shift();
      const isStill =
        stats.still.length === STILL_SAMPLES &&
        AXES.every((axis) => {
          const values = stats.still.map((sample) => sample[axis]);
          return Math.max(...values) - Math.min(...values) < 4;
        });
      if (isStill) {
        AXES.forEach((axis) => {
          stats.bias[axis] =
            stats.still.reduce((sum, sample) => sum + sample[axis], 0) / STILL_SAMPLES;
        });
      }

      const gyro = {};
      AXES.forEach((axis) => {
        gyro[axis] = imu.gyro[axis] - stats.bias[axis];
        stats.gyroPeak[axis] = Math.max(stats.gyroPeak[axis], Math.abs(gyro[axis]));
        stats.min[axis] = Math.min(stats.min[axis], imu.accel[axis]);
        stats.max[axis] = Math.max(stats.max[axis], imu.accel[axis]);
      });

      const total = Math.hypot(imu.accel.x, imu.accel.y, imu.accel.z);
      if (total > 0.8 && total < 1.2) stats.gravity = true;
      latestRef.current = { gyro, accel: imu.accel, total };
    });

    // Refresh the screen 10 times per second, reports arrive much faster
    const interval = setInterval(() => {
      const stats = statsRef.current;
      if (!latestRef.current) return;
      setView({
        ...latestRef.current,
        gyroOk: AXES.map((axis) => stats.gyroPeak[axis] >= 120),
        accelOk: AXES.map((axis) => stats.max[axis] - stats.min[axis] >= 0.5),
        gravity: stats.gravity,
      });
    }, 100);

    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, [controller]);

  const complete =
    view && view.gravity && view.gyroOk.every(Boolean) && view.accelOk.every(Boolean);

  useEffect(() => {
    if (!complete) return undefined;
    const timeout = setTimeout(() => actionsRef.current.pass(), 1500);
    return () => clearTimeout(timeout);
  }, [complete]);

  const renderAxis = (name, value, scale, digits, done) => (
    <div key={name}>
      <Row style={{ justifyContent: "space-between" }}>
        <span>{name}</span>
        <Check $done={done}>{value.toFixed(digits)}</Check>
      </Row>
      <Meter>
        <div style={{ width: `${Math.min(100, (Math.abs(value) / scale) * 100)}%` }} />
      </Meter>
    </div>
  );

  return (
    <>
      <p>
        Turn the controller a full circle around each axis until every value
        turns green.
      </p>
      {view ? (
        <SensorGrid>
          <div>
            <h3>Gyroscope (°/s)</h3>
            {AXES.map((axis, i) =>
              renderAxis(GYRO_NAMES[axis], view.gyro[axis], 360, 1, view.gyroOk[i]),
            )}
          </div>
          <div>
            <h3>Accelerometer (g)</h3>
            {AXES.map((axis, i) =>
              renderAxis(axis.toUpperCase(), view.accel[axis], 1.5, 2, view.accelOk[i]),
            )}
          </div>
        </SensorGrid>
      ) : null}
      {view ? (
        <Note>
          Total acceleration: {view.total.toFixed(2)} g (about 1.00 when the
          controller lies still).
        </Note>
      ) : null}
      <Row>
        <Button
          onClick={() => {
            statsRef.current = emptyStats();
          }}
        >
          Restart
        </Button>
      </Row>
    </>
  );
}
