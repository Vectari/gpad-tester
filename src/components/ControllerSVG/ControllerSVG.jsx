// Original line drawings of the four controllers, made for GPadTester.com.
// variant: "ds5", "ds4", "xone" or "xseries"

const LINE = "#1c1f23";
const BODY = "#ffffff";
const PLATE = "#eceef1";
const TITLES = {
  ds5: "DualSense controller",
  ds4: "DualShock 4 controller",
  xone: "Xbox One controller",
  xseries: "Xbox Series controller",
};

const BODIES = {
  ds5: "M170 100C200 92 220 98 232 108H368C380 98 400 92 430 100C470 108 492 128 505 168C530 240 552 320 548 362C545 398 515 412 492 394C462 368 445 320 420 300C408 292 392 292 380 292H220C208 292 192 292 180 300C155 320 138 368 108 394C85 412 55 398 52 362C48 320 70 240 95 168C108 128 130 108 170 100Z",
  ds4: "M130 108H470C495 110 508 135 518 170C540 250 560 330 548 372C538 405 500 405 484 378C462 342 448 295 420 280C405 300 370 305 355 280H245C230 305 195 300 180 280C152 295 138 342 116 378C100 405 62 405 52 372C40 330 60 250 82 170C92 135 105 110 130 108Z",
  xone: "M195 98C222 94 235 108 260 108H340C365 108 378 94 405 98C455 106 492 130 508 172C538 245 566 335 550 378C536 414 500 408 474 380C444 345 425 305 388 300H212C175 305 156 345 126 380C100 408 64 414 50 378C34 335 62 245 92 172C108 130 145 106 195 98Z",
  xseries:
    "M196 102C222 96 240 108 262 108H338C360 108 378 96 404 102C450 110 484 132 500 172C528 240 552 325 540 368C528 406 496 404 470 376C442 342 422 304 386 298H214C178 304 158 342 130 376C104 404 72 406 60 368C48 325 72 240 100 172C116 132 150 110 196 102Z",
};

const LAYOUTS = {
  ds: {
    leftStick: [232, 248],
    rightStick: [368, 248],
    dpad: [150, 174],
    face: [450, 174],
    bumpers: [[132, 74], [396, 74]],
    triggers: [[148, 8], [412, 8]],
  },
  xbox: {
    leftStick: [165, 176],
    rightStick: [372, 250],
    dpad: [228, 250],
    face: [435, 176],
    bumpers: [[138, 72], [390, 72]],
    triggers: [[154, 6], [406, 6]],
  },
};

const fill = (pressed, idle = BODY) => (pressed ? LINE : idle);

function Stick({ center, x = 0, y = 0, pressed }) {
  const [cx, cy] = center;
  return (
    <g>
      <circle cx={cx} cy={cy} r="36" fill={PLATE} />
      <circle cx={cx + x * 10} cy={cy + y * 10} r="27" fill={fill(pressed)} />
      <circle cx={cx + x * 10} cy={cy + y * 10} r="18" fill="none" opacity="0.5" />
    </g>
  );
}

// Arrow shaped keys of PlayStation or the cross of Xbox
function Dpad({ center, variant, up, right, down, left }) {
  const [cx, cy] = center;
  const playstation = variant === "ds4" || variant === "ds5";
  const arm = playstation
    ? "M-12 -37H12Q14 -37 14 -35V-21L0 -7L-14 -21V-35Q-14 -37 -12 -37Z"
    : "M-12 -36H12V-12L0 0L-12 -12Z";

  return (
    <g transform={`translate(${cx} ${cy})`}>
      {variant === "xseries" ? <circle r="43" fill={PLATE} /> : null}
      {[up, right, down, left].map((pressed, i) => (
        <path key={i} d={arm} transform={`rotate(${i * 90})`} fill={fill(pressed)} />
      ))}
    </g>
  );
}

const PS_SYMBOLS = {
  top: <path d="M0 -8L8 6H-8Z" />,
  right: <circle r="7.5" />,
  bottom: <path d="M-6 -6L6 6M6 -6L-6 6" />,
  left: <rect x="-6.5" y="-6.5" width="13" height="13" />,
};
const XBOX_LETTERS = { top: "Y", right: "B", bottom: "A", left: "X" };

function FaceButtons({ center, playstation, pressed }) {
  const [cx, cy] = center;
  const positions = { top: [0, -34], right: [34, 0], bottom: [0, 34], left: [-34, 0] };

  return Object.entries(positions).map(([key, [dx, dy]]) => {
    const color = pressed[key] ? BODY : LINE;
    return (
      <g key={key} transform={`translate(${cx + dx} ${cy + dy})`}>
        <circle r="17" fill={fill(pressed[key])} />
        {playstation ? (
          <g fill="none" stroke={color} strokeWidth="2.5">
            {PS_SYMBOLS[key]}
          </g>
        ) : (
          <text
            y="6"
            textAnchor="middle"
            fontSize="18"
            fontWeight="700"
            fontFamily="Roboto, Arial, sans-serif"
            fill={color}
            stroke="none"
          >
            {XBOX_LETTERS[key]}
          </text>
        )}
      </g>
    );
  });
}

export function ControllerSVG({
  variant = "ds5",
  leftX,
  leftY,
  rightX,
  rightY,
  l3Pressed,
  r3Pressed,
  lt = 0,
  rt = 0,
  lbPressed,
  rbPressed,
  APressed,
  BPressed,
  XPressed,
  YPressed,
  upPressed,
  downPressed,
  leftPressed,
  rightPressed,
  sharePressed,
  optionsPressed,
  logoPressed,
  touchbarPressed,
  mutePressed,
}) {
  const playstation = variant === "ds4" || variant === "ds5";
  const layout = playstation ? LAYOUTS.ds : LAYOUTS.xbox;

  return (
    <svg
      viewBox="30 0 540 420"
      role="img"
      aria-label={TITLES[variant]}
      stroke={LINE}
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* Triggers fill up with their travel */}
      {[lt, rt].map((value, i) => {
        const [x, y] = layout.triggers[i];
        return (
          <g key={i}>
            <rect x={x} y={y} width="40" height="58" rx="12" fill={BODY} />
            <rect x={x} y={y} width="40" height="58" rx="12" fill={LINE} fillOpacity={value} />
          </g>
        );
      })}
      {[lbPressed, rbPressed].map((pressed, i) => {
        const [x, y] = layout.bumpers[i];
        return <rect key={i} x={x} y={y} width="72" height="22" rx="10" fill={fill(pressed)} />;
      })}

      <path d={BODIES[variant]} fill={BODY} />

      {variant === "ds5" ? (
        <>
          <path d="M180 214C210 205 390 205 420 214L424 284Q420 292 408 292H192Q180 292 176 284Z" fill={PLATE} />
          <path d="M210 112H390L376 196Q374 206 362 206H238Q226 206 224 196Z" fill={fill(touchbarPressed)} />
          <path d="M203 118L217 198M397 118L383 198" stroke="#9aa0a8" strokeWidth="5" />
          <rect x="286" y="268" width="28" height="9" rx="4" fill={fill(mutePressed)} />
        </>
      ) : null}

      {variant === "ds4" ? (
        <>
          <rect x="222" y="112" width="156" height="86" rx="12" fill={fill(touchbarPressed)} />
          <rect x="262" y="100" width="76" height="8" rx="3" fill="#9aa0a8" />
          {[-12, -4, 4, 12].map((dx) =>
            [212, 220].map((y) => (
              <circle key={`${dx}-${y}`} cx={300 + dx} cy={y} r="1.5" fill={LINE} stroke="none" />
            )),
          )}
        </>
      ) : null}

      {playstation ? (
        <>
          <rect x="192" y="124" width="13" height="28" rx="6.5" fill={fill(sharePressed)} />
          <rect x="395" y="124" width="13" height="28" rx="6.5" fill={fill(optionsPressed)} />
          <circle cx="300" cy="248" r="13" fill={fill(logoPressed)} />
        </>
      ) : (
        <>
          {variant === "xone" ? (
            <path d="M254 108L268 160H332L346 108" fill={PLATE} />
          ) : null}
          <circle cx="300" cy="134" r="21" fill={fill(logoPressed)} />
          <circle cx="300" cy="134" r="13" fill="none" opacity="0.4" />
          <circle cx="266" cy="180" r="12" fill={fill(sharePressed)} />
          <circle cx="334" cy="180" r="12" fill={fill(optionsPressed)} />
          {variant === "xseries" ? (
            <rect x="287" y="203" width="26" height="13" rx="6.5" fill={fill(touchbarPressed)} />
          ) : null}
        </>
      )}

      <Dpad
        center={layout.dpad}
        variant={variant}
        up={upPressed}
        right={rightPressed}
        down={downPressed}
        left={leftPressed}
      />
      <FaceButtons
        center={layout.face}
        playstation={playstation}
        pressed={{ top: YPressed, right: BPressed, bottom: APressed, left: XPressed }}
      />
      <Stick center={layout.leftStick} x={leftX} y={leftY} pressed={l3Pressed} />
      <Stick center={layout.rightStick} x={rightX} y={rightY} pressed={r3Pressed} />
    </svg>
  );
}
