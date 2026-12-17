import type { ReactNode } from "react";

const INK = "#092f2a";
const LIME = "#bafd66";
const YELLOW = "#ffe556";
const EMBER = "#ff572d";
const TEAL = "#085e51";
const PAPER = "#fffef6";

type Px = [x: number, y: number, w: number, h: number, fill: string];

function PixelArt({ size, px }: { size: number; px: Px[] }) {
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {px.map(([x, y, w, h, fill], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
      ))}
    </svg>
  );
}

// Monitor with a phone in front of it.
const screens: Px[] = [
  [1, 2, 11, 9, INK],
  [2, 3, 9, 7, PAPER],
  [3, 4, 3, 1, INK],
  [3, 6, 5, 1, EMBER],
  [3, 8, 4, 1, TEAL],
  [6, 11, 1, 2, INK],
  [4, 13, 5, 1, INK],
  [10, 6, 5, 8, INK],
  [11, 7, 3, 5, LIME],
];

// Padlock.
const lock: Px[] = [
  [5, 2, 6, 1, INK],
  [4, 3, 1, 4, INK],
  [11, 3, 1, 4, INK],
  [3, 7, 10, 8, INK],
  [4, 8, 8, 6, YELLOW],
  [7, 9, 2, 3, INK],
];

// Bar chart on two axes.
const chart: Px[] = [
  [2, 2, 1, 12, INK],
  [2, 13, 12, 1, INK],
  [4, 9, 2, 4, LIME],
  [4, 9, 2, 1, INK],
  [7, 7, 2, 6, YELLOW],
  [7, 7, 2, 1, INK],
  [10, 4, 2, 9, INK],
];

// Two-pixel-thick tick.
const tick: Px[] = [
  [2, 6, 1, 2, INK],
  [3, 7, 1, 2, INK],
  [4, 8, 1, 2, INK],
  [5, 7, 1, 2, INK],
  [6, 6, 1, 2, INK],
  [7, 5, 1, 2, INK],
  [8, 4, 1, 2, INK],
  [9, 3, 1, 2, INK],
];

const checks: {
  title: string;
  detail: string;
  tile: string;
  icon: ReactNode;
}[] = [
  {
    title: "UI that holds up",
    detail: "Every screen tested on phone and desktop",
    tile: "var(--sky)",
    icon: <PixelArt size={16} px={screens} />,
  },
  {
    title: "Security basics done",
    detail:
      "Sign-in, permissions, secrets and data handling reviewed before launch",
    tile: YELLOW,
    icon: <PixelArt size={16} px={lock} />,
  },
  {
    title: "Analytics from day one",
    detail: "Sign-ups, key actions and drop-offs tracked from launch",
    tile: "#ff926b",
    icon: <PixelArt size={16} px={chart} />,
  },
];

export default function Checks() {
  return (
    <section className="studio-wrap studio-split checks" id="checks">
      <div>
        <span className="studio-label">Included in every launch</span>
        <h2>
          Checked before it’s <span className="checks-mark">live.</span>
        </h2>
        <p className="section-intro">
          Every launch ships with these three checks, not sold as extras.
        </p>
      </div>
      <ol>
        {checks.map(({ title, detail, tile, icon }, i) => (
          <li key={title}>
            <span className="step-number" aria-hidden="true">
              {"0" + (i + 1)}
            </span>
            <span className="check-tile" style={{ background: tile }}>
              {icon}
            </span>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
            <span className="check-done">
              <PixelArt size={12} px={tick} />
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
