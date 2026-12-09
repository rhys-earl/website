"use client";

// A small agent-based SIRS outbreak that runs in the visitor's browser.
// Dots move around; infected dots infect susceptible dots they touch,
// recover after a while, and lose immunity later, so the outbreak returns in waves.

import { useEffect, useRef, useState } from "react";

const S = 0;
const I = 1;
const R = 2;

type Agent = { x: number; y: number; vx: number; vy: number; s: 0 | 1 | 2; t: number };

const CFG = {
  speed: 20, // px per second
  dot: 2.4, // dot radius, px
  contact: 10, // infection distance, px
  beta: 3, // infection rate per second while in contact
  infectious: 3.5, // seconds infected
  immunity: 24, // seconds immune before waning
  sampleEvery: 0.1, // seconds between chart samples
  history: 600, // chart samples kept (60 s)
};

type Colors = { s: string; i: string; r: string; line: string };

function readColors(): Colors {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string) => css.getPropertyValue(name).trim();
  return { s: v("--muted"), i: v("--infected"), r: v("--accent"), line: v("--line") };
}

export default function OutbreakSim() {
  const simRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<HTMLCanvasElement>(null);
  const countRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const sim = simRef.current!;
    const chart = chartRef.current!;
    const sctx = sim.getContext("2d")!;
    const cctx = chart.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let colors = readColors();
    let W = 0;
    let H = 0;
    let CW = 0;
    let CH = 0;
    let agents: Agent[] = [];
    const hist: [number, number, number][] = [];
    let sampleClock = 0;
    let importClock = 0;
    let countClock = 0;
    let raf = 0;
    let last = 0;
    let visible = true;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    function seed() {
      const n = Math.round(Math.min(340, Math.max(140, (W * H) / 430)));
      agents = Array.from({ length: n }, () => {
        const a = rand(0, Math.PI * 2);
        return { x: rand(0, W), y: rand(0, H), vx: Math.cos(a) * CFG.speed, vy: Math.sin(a) * CFG.speed, s: S, t: 0 };
      });
      for (let k = 0; k < 3; k++) infect(agents[Math.floor(Math.random() * n)]);
      hist.length = 0;
    }

    function infect(a: Agent) {
      a.s = I;
      a.t = CFG.infectious * rand(0.7, 1.3);
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const oldW = W;
      const oldH = H;
      W = sim.clientWidth;
      H = sim.clientHeight;
      CW = chart.clientWidth;
      CH = chart.clientHeight;
      sim.width = W * dpr;
      sim.height = H * dpr;
      chart.width = CW * dpr;
      chart.height = CH * dpr;
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!agents.length || !oldW || !oldH) seed();
      else
        for (const a of agents) {
          a.x = (a.x / oldW) * W;
          a.y = (a.y / oldH) * H;
        }
      draw();
    }

    function step(dt: number) {
      // move and bounce
      for (const a of agents) {
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        if (a.x < 0 || a.x > W) {
          a.vx *= -1;
          a.x = Math.max(0, Math.min(W, a.x));
        }
        if (a.y < 0 || a.y > H) {
          a.vy *= -1;
          a.y = Math.max(0, Math.min(H, a.y));
        }
        // gentle wander
        const turn = rand(-1, 1) * dt * 0.8;
        const c = Math.cos(turn);
        const s = Math.sin(turn);
        const vx = a.vx * c - a.vy * s;
        a.vy = a.vx * s + a.vy * c;
        a.vx = vx;
      }

      // transmission: spatial grid so each dot only checks its neighbours
      const cell = CFG.contact;
      const cols = Math.ceil(W / cell) + 1;
      const grid = new Map<number, Agent[]>();
      for (const a of agents) {
        if (a.s !== S) continue;
        const key = Math.floor(a.y / cell) * cols + Math.floor(a.x / cell);
        const bucket = grid.get(key);
        if (bucket) bucket.push(a);
        else grid.set(key, [a]);
      }
      const p = 1 - Math.exp(-CFG.beta * dt);
      const c2 = CFG.contact * CFG.contact;
      const newly: Agent[] = [];
      for (const a of agents) {
        if (a.s !== I) continue;
        const cx = Math.floor(a.x / cell);
        const cy = Math.floor(a.y / cell);
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            const bucket = grid.get((cy + dy) * cols + (cx + dx));
            if (!bucket) continue;
            for (const b of bucket) {
              const ex = a.x - b.x;
              const ey = a.y - b.y;
              if (ex * ex + ey * ey < c2 && Math.random() < p) newly.push(b);
            }
          }
      }
      for (const b of newly) if (b.s === S) infect(b);

      // recovery and waning immunity
      let nI = 0;
      for (const a of agents) {
        if (a.s === S) continue;
        a.t -= dt;
        if (a.t > 0) {
          if (a.s === I) nI++;
          continue;
        }
        if (a.s === I) {
          a.s = R;
          a.t = CFG.immunity * rand(0.8, 1.2);
        } else a.s = S;
      }

      // importation: if the outbreak dies out, a new case arrives
      if (nI === 0) {
        importClock += dt;
        if (importClock > 1.5) {
          const sus = agents.filter((a) => a.s === S);
          if (sus.length) infect(sus[Math.floor(Math.random() * sus.length)]);
          importClock = 0;
        }
      } else importClock = 0;

      sampleClock += dt;
      if (sampleClock >= CFG.sampleEvery) {
        sampleClock = 0;
        hist.push(counts());
        if (hist.length > CFG.history) hist.shift();
      }
    }

    function counts(): [number, number, number] {
      let s = 0;
      let i = 0;
      let r = 0;
      for (const a of agents) {
        if (a.s === S) s++;
        else if (a.s === I) i++;
        else r++;
      }
      return [s, i, r];
    }

    function draw() {
      sctx.clearRect(0, 0, W, H);
      const layers: [0 | 1 | 2, string, number, number][] = [
        [S, colors.s, 0.35, CFG.dot],
        [R, colors.r, 0.75, CFG.dot],
        [I, colors.i, 1, CFG.dot + 0.8],
      ];
      for (const [state, col, alpha, rad] of layers) {
        sctx.fillStyle = col;
        sctx.globalAlpha = alpha;
        sctx.beginPath();
        for (const a of agents) {
          if (a.s !== state) continue;
          sctx.moveTo(a.x + rad, a.y);
          sctx.arc(a.x, a.y, rad, 0, Math.PI * 2);
        }
        sctx.fill();
      }
      sctx.globalAlpha = 1;

      // stacked area chart: infected at the bottom, then recovered, then susceptible
      cctx.clearRect(0, 0, CW, CH);
      const n = agents.length || 1;
      if (hist.length > 1) {
        // newest sample on the right edge, older samples scroll left
        const x = (k: number) => CW - ((hist.length - 1 - k) / (CFG.history - 1)) * CW;
        const band = (lo: (h: number[]) => number, hi: (h: number[]) => number, col: string, alpha: number) => {
          cctx.beginPath();
          hist.forEach((h, k) => cctx.lineTo(x(k), CH - (hi(h) / n) * CH));
          for (let k = hist.length - 1; k >= 0; k--) cctx.lineTo(x(k), CH - (lo(hist[k]) / n) * CH);
          cctx.closePath();
          cctx.fillStyle = col;
          cctx.globalAlpha = alpha;
          cctx.fill();
        };
        band(() => 0, (h) => h[1], colors.i, 0.9);
        band((h) => h[1], (h) => h[1] + h[2], colors.r, 0.35);
        band((h) => h[1] + h[2], () => n, colors.s, 0.1);
        cctx.globalAlpha = 1;
      }
      cctx.fillStyle = colors.line;
      cctx.fillRect(0, CH - 1, CW, 1);
    }

    function writeCounts() {
      const c = counts();
      c.forEach((v, k) => {
        const el = countRefs.current[k];
        if (el) el.textContent = String(v);
      });
    }

    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (!pausedRef.current) {
        step(dt);
        draw();
        countClock += dt;
        if (countClock > 0.25) {
          countClock = 0;
          writeCounts();
        }
      }
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (raf || reduced || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    resize();
    if (reduced) {
      // Still frame: run the model forward without drawing, then draw once.
      for (let k = 0; k < 900; k++) step(1 / 30);
      draw();
      writeCounts();
    } else start();

    const ro = new ResizeObserver(resize);
    ro.observe(sim);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(sim);
    const mo = new MutationObserver(() => {
      colors = readColors();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  const legend = [
    { label: "Susceptible", cls: "sus" },
    { label: "Infected", cls: "inf" },
    { label: "Recovered", cls: "rec" },
  ];

  return (
    <div className="sim">
      <div className="sim-legend mono">
        {legend.map((l, k) => (
          <span key={l.label} className={`sim-key ${l.cls}`}>
            {l.label}{" "}
            <span className="sim-count" ref={(el) => void (countRefs.current[k] = el)}>
              –
            </span>
          </span>
        ))}
      </div>
      <canvas
        ref={simRef}
        className="sim-canvas"
        role="img"
        aria-label="A live simulation of an outbreak: infected dots pass infection to the susceptible dots they touch, recover, and later lose immunity, so the outbreak returns in waves."
      />
      <canvas ref={chartRef} className="sim-chart" aria-hidden="true" />
      <div className="sim-foot">
        <span className="mono">SIRS model, running live</span>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Play the simulation" : "Pause the simulation"}
        >
          {paused ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="4.5" width="4" height="15" rx="1" />
              <rect x="14" y="4.5" width="4" height="15" rx="1" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
