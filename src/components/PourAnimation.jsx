export const flavors = [
  {
    id: "mango",
    pill: "Mango",
    name: "Mango Blast",
    price: 160,
    juice: "#f5a623",
    light: "#ffd46b",
    bg: "linear-gradient(160deg, #fff1c9, #ffd9a0)",
    peel: "#f59a1f",
    flesh: "#ffc65c",
  },
  {
    id: "berry",
    pill: "Berry",
    name: "Berry Blast",
    price: 190,
    juice: "#d4366b",
    light: "#f77fa3",
    bg: "linear-gradient(160deg, #ffe0e8, #ffb9cd)",
    peel: "#e5566f",
    flesh: "#ff9bb0",
  },
  {
    id: "green",
    pill: "Green",
    name: "Green Detox",
    price: 180,
    juice: "#5aa832",
    light: "#a8dc6b",
    bg: "linear-gradient(160deg, #e9f7cf, #c6e8a0)",
    peel: "#6aa72a",
    flesh: "#cdeb8a",
  },
];

// Wave shape: one full wave every 100 units, 400 units wide, filled below.
const wave = "M0 0 q25 -9 50 0" + " t50 0".repeat(7) + " V300 H0 Z";

const bubbles = [
  { x: 112, r: 3, d: 0, bx: 6 },
  { x: 140, r: 2, d: 0.7, bx: -5 },
  { x: 168, r: 4, d: 1.3, bx: 4 },
  { x: 128, r: 2.5, d: 1.9, bx: -4 },
  { x: 190, r: 3, d: 2.4, bx: -6 },
  { x: 152, r: 2, d: 0.4, bx: 5 },
];

const drops = [
  { x: 118, dx: -26, dy: -34, r: 3.5 },
  { x: 134, dx: -12, dy: -52, r: 4.5 },
  { x: 150, dx: 4, dy: -62, r: 5 },
  { x: 166, dx: 16, dy: -50, r: 4 },
  { x: 182, dx: 28, dy: -36, r: 3.5 },
  { x: 142, dx: -20, dy: -28, r: 2.5 },
  { x: 160, dx: 22, dy: -30, r: 2.5 },
];

const segments = [0, 45, 90, 135, 180, 225, 270, 315];

export default function PourAnimation({ flavor }) {
  return (
    <div
      className="pour-stage"
      style={{
        "--juice": flavor.juice,
        "--juice-light": flavor.light,
        background: flavor.bg,
      }}
      aria-hidden="true"
    >
      <div className="pour-sun" />

      <span className="drift pour-float-fruit" style={{ left: "9%", top: "14%", fontSize: 40 }}>🍊</span>
      <span className="drift pour-float-fruit" style={{ right: "10%", bottom: "18%", fontSize: 34, animationDelay: "1.5s" }}>🍃</span>
      <span className="drift pour-float-fruit" style={{ right: "14%", top: "12%", fontSize: 28, animationDelay: "3s" }}>🍋</span>

      <svg viewBox="0 0 300 400" className="pour-svg">
        <defs>
          <clipPath id="pourClip">
            <path d="M68 88H232L208 342Q207 352 197 352H103Q93 352 92 342Z" />
          </clipPath>

          <linearGradient id="pourBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.25" />
          </linearGradient>

          <pattern id="pourStripe" width="9" height="26" patternUnits="userSpaceOnUse">
            <rect width="9" height="13" fill="#fff" />
            <rect y="13" width="9" height="13" fill="#e8553a" />
          </pattern>
        </defs>

        {/* Shadow on the table */}
        <ellipse cx="150" cy="364" rx="92" ry="9" fill="#000" opacity="0.14" />

        <g className="pour-fadein">
          <g className="pour-float">

            {/* Glass back */}
            <path
              d="M60 80H240L214 344Q212 358 198 358H102Q88 358 86 344Z"
              fill="#fff"
              fillOpacity="0.2"
            />

            {/* Juice */}
            <g clipPath="url(#pourClip)">
              <g className="pour-liquid">
                <g transform="translate(0 126)">
                  <path className="pour-wave-back pour-light" d={wave} opacity="0.75" />
                </g>
                <g transform="translate(0 130)">
                  <path className="pour-wave-front pour-juice" d={wave} />
                </g>
                <rect x="60" y="130" width="180" height="240" fill="url(#pourBody)" />

                {bubbles.map((b, i) => (
                  <circle
                    key={i}
                    className="pour-bubble"
                    cx={b.x}
                    cy="338"
                    r={b.r}
                    fill="#fff"
                    style={{ "--bd": `${b.d}s`, "--bx": `${b.bx}px` }}
                  />
                ))}
              </g>
            </g>

            {/* Straw */}
            <g className="pour-straw">
              <g transform="translate(210 -10) rotate(6.7)">
                <rect width="9" height="355" rx="4" fill="url(#pourStripe)" />
              </g>
            </g>

            {/* Pour stream */}
            <line
              className="pour-stream pour-stroke"
              x1="150" y1="-300" x2="150" y2="346"
              pathLength="100"
              strokeWidth="16"
            />
            <line
              className="pour-flow"
              x1="146" y1="-300" x2="146" y2="346"
              stroke="#fff"
              strokeWidth="3"
              strokeOpacity="0.55"
            />

            {/* Glass front: outline, base, highlights, rim */}
            <path
              d="M60 80H240L214 344Q212 358 198 358H102Q88 358 86 344Z"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.9"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M95 338H205L204 346Q203 352 197 352H103Q97 352 96 346Z"
              fill="#fff"
              fillOpacity="0.3"
            />
            <path d="M82 104L100 330" stroke="#fff" strokeOpacity="0.55" strokeWidth="7" strokeLinecap="round" />
            <path d="M222 118L210 250" stroke="#fff" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="150" cy="80" rx="90" ry="8" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="3" />

            {/* Condensation */}
            <g className="pour-dew" fill="#fff" fillOpacity="0.55">
              <ellipse cx="112" cy="190" rx="2.5" ry="3.5" />
              <ellipse cx="195" cy="170" rx="2" ry="3" />
              <ellipse cx="124" cy="262" rx="3" ry="4" />
              <ellipse cx="188" cy="285" rx="2.5" ry="3.5" />
              <ellipse cx="205" cy="215" rx="1.8" ry="2.6" />
            </g>
          </g>
        </g>

        {/* Splash when the pour ends */}
        {drops.map((d, i) => (
          <circle
            key={i}
            className="pour-drop pour-juice"
            cx={d.x}
            cy="128"
            r={d.r}
            style={{
              "--dx": `${d.dx}px`,
              "--dy": `${d.dy}px`,
              animationDelay: `${3.7 + i * 0.04}s`,
            }}
          />
        ))}

        {/* Fruit slice on the rim */}
        <g className="pour-slice">
          <g transform="translate(76 70)">
            <circle r="32" fill={flavor.peel} />
            <circle r="28" fill="#fff6e2" />
            <circle r="25" fill={flavor.flesh} />
            {segments.map((a) => (
              <line
                key={a}
                x1="0" y1="0" x2="0" y2="-25"
                stroke="#fff6e2"
                strokeWidth="2"
                transform={`rotate(${a})`}
              />
            ))}
            <circle r="3.5" fill="#fff6e2" />
            <ellipse cx="-9" cy="-10" rx="4" ry="2" fill="#fff" opacity="0.45" transform="rotate(-40 -9 -10)" />
          </g>
        </g>
      </svg>
    </div>
  );
}