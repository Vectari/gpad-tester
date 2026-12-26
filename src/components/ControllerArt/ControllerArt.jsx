// Line drawings: "Gamepad Line Art Pack" by gidedin (CC0)
// https://gidedin.itch.io/gamepad-line-art-pack
// The highlights below are placed in the coordinates of each drawing.
import xboxSeries from "./xbox-series.svg";
import xboxOne from "./xbox-one.svg";
import dualSenseEdge from "./dualsense-edge.svg";
import dualSense from "./dualsense.svg";
import dualShock4 from "./dualshock-4.svg";

const INK = "#1c1f23";
const PRESSED = "#8b9097";

const mirror = (points, center) => points.map(([x, y]) => [2 * center - x, y]);
const polygon = (points) => `M${points.map((p) => p.join(" ")).join("L")}Z`;
const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const pill = (x, y, width, height) => {
  const r = Math.min(width, height) / 2;
  return `M${x + r} ${y}h${width - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${height - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - width}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - height}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
};

// Cross shaped D-pad of Xbox: centre, half width of an arm and arm length
const cross = (x, y, half, arm) => ({
  up: `M${x - half} ${y - half - arm}h${2 * half}v${arm}l${-half} ${half}l${-half} ${-half}Z`,
  down: `M${x - half} ${y + half + arm}h${2 * half}v${-arm}l${-half} ${-half}l${-half} ${half}Z`,
  left: `M${x - half - arm} ${y - half}v${2 * half}h${arm}l${half} ${-half}l${-half} ${-half}Z`,
  right: `M${x + half + arm} ${y - half}v${2 * half}h${-arm}l${-half} ${-half}l${half} ${-half}Z`,
});

const SERIES_LB = [[281, 145], [309, 100], [359, 65], [419, 42], [479, 38], [499, 48], [527, 88], [459, 83], [389, 92], [329, 115], [289, 140]];
const ONE_LB = [[281, 144], [303, 109], [353, 84], [423, 61], [473, 59], [493, 74], [523, 99], [453, 101], [373, 112], [315, 134], [285, 147]];
const EDGE_L1 = [[240, 131], [265, 86], [340, 61], [410, 63], [418, 86], [340, 106], [250, 136]];

const DS4_L1 = [[229, 106], [235, 89], [254, 76], [304, 68], [354, 70], [399, 84], [404, 100], [324, 97], [234, 108]];
const DS4_LEFT = [[188, 290], [250, 294], [282, 329], [250, 364], [188, 368]];

// Face buttons and D-pad sit in the same places on DualSense and DualSense Edge
const DUALSENSE_BUTTONS = {
  lb: polygon(EDGE_L1),
  rb: polygon(mirror(EDGE_L1, 767)),
  A: circle(1202, 390, 41),
  B: circle(1290, 306, 41),
  X: circle(1113, 306, 41),
  Y: circle(1202, 220, 41),
  view: pill(432, 144, 33, 60),
  menu: pill(1071, 144, 33, 60),
  up: polygon([[300, 206], [366, 206], [366, 256], [333, 288], [300, 256]]),
  down: polygon([[333, 324], [366, 357], [366, 406], [300, 406], [300, 357]]),
  left: polygon([[229, 272], [281, 272], [315, 306], [281, 340], [229, 340]]),
  right: polygon(mirror([[229, 272], [281, 272], [315, 306], [281, 340], [229, 340]], 333)),
};

const MODELS = {
  ds5: {
    name: "DualSense controller",
    image: dualSense,
    box: [38, 40, 1460, 952],
    triggers: [[290, -120], [1116, -120]],
    buttons: {
      ...DUALSENSE_BUTTONS,
      logo: circle(765, 480, 28),
      touchpad: polygon([[516, 95], [640, 81], [890, 81], [1018, 95], [992, 315], [970, 350], [930, 365], [600, 365], [560, 350], [538, 315]]),
      mute: pill(727, 558, 82, 34),
    },
    sticks: [[550, 502], [986, 502]],
  },
  ds4: {
    name: "DualShock 4 controller",
    image: dualShock4,
    box: [4, 49, 1527, 927],
    triggers: [[254, -111], [1150, -111]],
    buttons: {
      lb: polygon(DS4_L1),
      rb: polygon(mirror(DS4_L1, 767)),
      A: circle(1232, 425, 47),
      B: circle(1333, 329, 47),
      X: circle(1131, 329, 47),
      Y: circle(1232, 230, 47),
      logo: circle(767, 534, 40),
      view: pill(445, 149, 42, 80),
      menu: pill(1049, 149, 42, 80),
      touchpad: polygon([[515, 122], [535, 119], [1000, 119], [1019, 122], [1019, 355], [1000, 371], [535, 371], [515, 355]]),
      up: polygon([[261, 220], [339, 220], [335, 281], [300, 313], [265, 281]]),
      down: polygon([[300, 345], [335, 377], [339, 438], [261, 438], [265, 377]]),
      left: polygon(DS4_LEFT),
      right: polygon(mirror(DS4_LEFT, 300)),
    },
    sticks: [[534, 525], [1001, 525]],
  },
  xseries: {
    name: "Xbox Series controller",
    image: xboxSeries,
    box: [59, 20, 1417, 959],
    triggers: [[344, -140], [1062, -140]],
    buttons: {
      lb: polygon(SERIES_LB),
      rb: polygon(mirror(SERIES_LB, 768)),
      A: circle(1127, 416, 47),
      B: circle(1220, 327, 47),
      X: circle(1034, 327, 47),
      Y: circle(1127, 233, 47),
      logo: circle(768, 184, 60),
      view: circle(679, 316, 29),
      menu: circle(856, 316, 29),
      share: pill(716, 364, 104, 55),
      ...cross(576, 528, 33, 58),
    },
    sticks: [[396, 310], [951, 533]],
  },
  xone: {
    name: "Xbox One controller",
    image: xboxOne,
    box: [53, 39, 1430, 943],
    triggers: [[344, -121], [1060, -121]],
    buttons: {
      lb: polygon(ONE_LB),
      rb: polygon(mirror(ONE_LB, 767)),
      A: circle(1132, 424, 48),
      B: circle(1225, 334, 48),
      X: circle(1039, 334, 48),
      Y: circle(1131, 241, 48),
      logo: circle(767, 201, 60),
      view: circle(668, 332, 34),
      menu: circle(864, 332, 34),
      ...cross(568, 536, 33, 58),
    },
    sticks: [[393, 314], [952, 540]],
  },
  edge: {
    name: "DualSense Edge controller",
    image: dualSenseEdge,
    box: [40, 41, 1457, 951],
    triggers: [[300, -119], [1110, -119]],
    buttons: {
      ...DUALSENSE_BUTTONS,
      logo: circle(765, 476, 28),
      touchpad: polygon([[520, 96], [640, 81], [890, 81], [1015, 96], [990, 311], [970, 351], [935, 363], [595, 363], [560, 351], [540, 311]]),
      mute: pill(725, 556, 83, 35),
      fnLeft: polygon([[498, 621], [595, 621], [565, 681], [520, 683]]),
      fnRight: polygon([[940, 621], [1035, 621], [1015, 683], [970, 681]]),
    },
    sticks: [[550, 500], [985, 500]],
  },
};

// Takes the same props as the other controller drawings
export function ControllerArt({ variant = "xseries", lt = 0, rt = 0, ...props }) {
  const model = MODELS[variant];
  const [x, y, width, height] = model.box;
  const top = model.triggers[0][1] - 8;

  const pressed = {
    lb: props.lbPressed,
    rb: props.rbPressed,
    A: props.APressed,
    B: props.BPressed,
    X: props.XPressed,
    Y: props.YPressed,
    logo: props.logoPressed,
    view: props.sharePressed,
    menu: props.optionsPressed,
    // Button 17 is Share on Xbox and the touchpad on PlayStation
    share: props.touchbarPressed,
    touchpad: props.touchbarPressed,
    mute: props.mutePressed,
    fnLeft: props.fnLeftPressed,
    fnRight: props.fnRightPressed,
    up: props.upPressed,
    down: props.downPressed,
    left: props.leftPressed,
    right: props.rightPressed,
  };

  const sticks = [
    [props.leftX, props.leftY, props.l3Pressed],
    [props.rightX, props.rightY, props.r3Pressed],
  ];

  return (
    <svg viewBox={`${x} ${top} ${width} ${y + height - top}`} role="img" aria-label={model.name}>
      {[lt, rt].map((value, i) => {
        const [tx, ty] = model.triggers[i];
        const shape = `M${tx} ${ty + 150}l18 -112q6 -38 47 -38t47 38l18 112q-65 -16 -130 0Z`;
        return (
          <g key={i} stroke={INK} strokeWidth="8" strokeLinejoin="round">
            <path d={shape} fill="#ffffff" />
            <path d={shape} fill={INK} fillOpacity={value} />
          </g>
        );
      })}

      {/* Highlights lie under the drawing, so its lines and letters stay visible */}
      {Object.entries(model.buttons).map(([name, d]) =>
        d && pressed[name] ? <path key={name} d={d} fill={PRESSED} /> : null,
      )}
      {sticks.map(([sx = 0, sy = 0, down], i) => {
        const [cx, cy] = model.sticks[i];
        return (
          <circle
            key={i}
            cx={cx + sx * 40}
            cy={cy + sy * 40}
            r="50"
            fill={down ? INK : "#d5d8dd"}
          />
        );
      })}

      <image href={model.image} x={x} y={y} width={width} height={height} />
    </svg>
  );
}
