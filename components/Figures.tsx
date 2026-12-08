// Illustrative SVG figures. Shapes only: no real data, axes or numbers.

type Pt = [number, number];

const path = (pts: Pt[]) =>
  pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

// Deterministic jitter so server and client render the same thing.
const jitter = (i: number) => Math.sin(i * 12.9898) * 0.5 + Math.sin(i * 4.1414) * 0.5;

/* ───────── Hero: two epidemic waves, then a forecast fan ───────── */

export function ForecastFigure() {
  const W = 400;
  const top = 40;
  const bottom = 380;
  const left = 10;
  const right = 390;
  const now = 0.66;

  const f = (t: number) =>
    0.06 + 0.5 * Math.exp(-(((t - 0.28) / 0.09) ** 2)) + 0.82 * Math.exp(-(((t - 0.84) / 0.1) ** 2));
  const X = (t: number) => left + t * (right - left);
  const Y = (v: number) => bottom - v * (bottom - top);

  const steps = 120;
  const fitted: Pt[] = [];
  const median: Pt[] = [];
  const upper: Pt[] = [];
  const lower: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    if (t <= now) fitted.push([X(t), Y(f(t))]);
    if (t >= now) {
      const spread = 0.02 + 0.55 * (t - now);
      median.push([X(t), Y(f(t))]);
      upper.push([X(t), Y(Math.min(f(t) + spread, 1.02))]);
      lower.push([X(t), Y(Math.max(f(t) - spread * 0.7, 0))]);
    }
  }
  const band = `${path(upper)} ${path([...lower].reverse()).replace("M", "L")} Z`;

  const dots: Pt[] = [];
  for (let i = 0; i <= 44; i++) {
    const t = (i / 44) * now;
    dots.push([X(t), Y(Math.max(0.01, f(t) + jitter(i) * 0.05))]);
  }

  return (
    <svg viewBox={`0 0 ${W} 400`} role="img" aria-label="An epidemic curve with two waves of cases, followed by a forecast with a widening uncertainty band">
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1={left} x2={right} y1={Y(g)} y2={Y(g)} stroke="var(--line)" strokeWidth="1" />
      ))}
      <line x1={left} x2={right} y1={bottom} y2={bottom} stroke="var(--muted)" strokeWidth="1" />

      <path d={band} fill="var(--chart-band)" className="fade-late" />
      <path d={path(median)} fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 5" className="fade-late" />

      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.6" fill="var(--muted)" opacity="0.55" />
      ))}
      <path d={path(fitted)} pathLength={1} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" className="draw" />

      <line x1={X(now)} x2={X(now)} y1={top - 20} y2={bottom} stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx={X(now)} cy={Y(f(now))} r="5" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  );
}

/* ───────── Antibody decay: individual trajectories and a mean ───────── */

function AntibodyFigure() {
  const X = (t: number) => 20 + t * 280;
  const Y = (v: number) => 170 - v * 140;
  const curve = (a: number, k: number, c: number): Pt[] =>
    Array.from({ length: 41 }, (_, i) => {
      const t = i / 40;
      return [X(t), Y(c + a * Math.exp(-k * t))];
    });
  const people = [
    [0.8, 3.2, 0.12],
    [0.9, 2.2, 0.2],
    [0.7, 4.5, 0.08],
    [0.95, 2.8, 0.16],
    [0.6, 3.6, 0.14],
  ];
  return (
    <svg viewBox="0 0 320 190" aria-hidden="true">
      <line x1="20" x2="300" y1="170" y2="170" stroke="var(--muted)" strokeWidth="1" />
      {people.map(([a, k, c], i) => (
        <path key={i} d={path(curve(a, k, c))} fill="none" stroke="var(--muted)" strokeWidth="1" opacity="0.4" />
      ))}
      <path d={path(curve(0.8, 3.2, 0.14))} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      {[0, 0.15, 0.35, 0.6, 0.9].map((t) => (
        <circle key={t} cx={X(t)} cy={Y(0.14 + 0.8 * Math.exp(-3.2 * t))} r="4" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
      ))}
    </svg>
  );
}

/* ───────── Dengue: weekly bars, then a forecast line ───────── */

function DengueFigure() {
  const n = 26;
  const cut = 18;
  const g = (i: number) => 0.12 + 0.7 * Math.exp(-(((i - 21) / 5.5) ** 2));
  const bw = 280 / n;
  const Y = (v: number) => 170 - v * 150;
  const fc: Pt[] = [];
  const up: Pt[] = [];
  const lo: Pt[] = [];
  for (let i = cut; i < n; i++) {
    const x = 20 + i * bw + bw / 2;
    const s = 0.03 + (i - cut) * 0.035;
    fc.push([x, Y(g(i))]);
    up.push([x, Y(g(i) + s)]);
    lo.push([x, Y(Math.max(0, g(i) - s))]);
  }
  const band = `${path(up)} ${path([...lo].reverse()).replace("M", "L")} Z`;
  return (
    <svg viewBox="0 0 320 190" aria-hidden="true">
      <line x1="20" x2="300" y1="170" y2="170" stroke="var(--muted)" strokeWidth="1" />
      {Array.from({ length: cut }, (_, i) => {
        const v = Math.max(0.03, g(i) + jitter(i + 3) * 0.04);
        return <rect key={i} x={20 + i * bw + 1.5} y={Y(v)} width={bw - 3} height={170 - Y(v)} rx="1.5" fill="var(--muted)" opacity="0.45" />;
      })}
      <path d={band} fill="var(--chart-band)" />
      <path d={path(fc)} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1={20 + cut * bw} x2={20 + cut * bw} y1="14" y2="170" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 4" />
    </svg>
  );
}

/* ───────── Influenza: S → I → R, with immunity waning back to S ───────── */

function InfluenzaFigure() {
  const boxes = [
    { x: 20, label: "S" },
    { x: 125, label: "I" },
    { x: 230, label: "R" },
  ];
  return (
    <svg viewBox="0 0 320 190" aria-hidden="true">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
        </marker>
      </defs>
      {boxes.map((b, i) => (
        <g key={b.label}>
          <rect
            x={b.x}
            y="60"
            width="70"
            height="56"
            rx="8"
            fill={i === 1 ? "var(--accent)" : "var(--surface)"}
            stroke={i === 1 ? "var(--accent)" : "var(--line)"}
          />
          <text
            x={b.x + 35}
            y="96"
            textAnchor="middle"
            fontFamily="var(--font-display), Georgia, serif"
            fontSize="26"
            fill={i === 1 ? "var(--accent-ink)" : "var(--ink)"}
          >
            {b.label}
          </text>
        </g>
      ))}
      <line x1="92" x2="122" y1="88" y2="88" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 4" markerEnd="url(#arr)" className="flow" />
      <line x1="197" x2="227" y1="88" y2="88" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 4" markerEnd="url(#arr)" className="flow" />
      <path d="M265,120 C265,170 55,170 55,120" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="3 4" markerEnd="url(#arr)" className="flow" />
    </svg>
  );
}

export function AreaFigure({ id }: { id: "antibody" | "dengue" | "influenza" }) {
  if (id === "antibody") return <AntibodyFigure />;
  if (id === "dengue") return <DengueFigure />;
  return <InfluenzaFigure />;
}
