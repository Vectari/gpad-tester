// Symbols are drawn as SVG, so they are as bold as the letters on every system
const SYMBOLS = {
  "✕": { name: "Cross", shape: <path d="M5 5l14 14M19 5L5 19" /> },
  "○": { name: "Circle", shape: <circle cx="12" cy="12" r="8" /> },
  "□": { name: "Square", shape: <path d="M4.5 4.5h15v15h-15z" /> },
  "△": { name: "Triangle", shape: <path d="M12 3.5L21 19.5H3z" /> },
  "↑": { name: "D-pad up", shape: <path d="M12 20V5M5.5 11.5L12 5l6.5 6.5" /> },
  "↓": {
    name: "D-pad down",
    shape: <path d="M12 4v15M5.5 12.5L12 19l6.5-6.5" />,
  },
  "←": {
    name: "D-pad left",
    shape: <path d="M20 12H5M11.5 5.5L5 12l6.5 6.5" />,
  },
  "→": {
    name: "D-pad right",
    shape: <path d="M4 12h15M12.5 5.5L19 12l-6.5 6.5" />,
  },
};

export function ButtonLabel({ label }) {
  const symbol = SYMBOLS[label];
  if (!symbol) return label;

  return (
    <svg
      role="img"
      aria-label={symbol.name}
      viewBox="0 0 24 24"
      width="1.05em"
      height="1.05em"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ verticalAlign: "-0.15em" }}
    >
      {symbol.shape}
    </svg>
  );
}
