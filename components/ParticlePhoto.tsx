"use client";

// The home page background: the photo drawn full screen as coloured dots.
// Dots drift into place on load, ease away from the pointer and spring back.
// Runs only in the visitor's browser and stops animating when everything is at rest.

import { useEffect, useRef } from "react";

const CFG = {
  gap: 7, // css px between dot centres
  dot: 6, // css px dot size
  radius: 60, // pointer influence radius, css px
  push: 0.9, // pointer push strength
  spring: 0.06, // pull back towards home
  damping: 0.84, // velocity kept each step
  // Which part of the photo to keep in view when it's cropped to the screen:
  // the point (focusX, focusY) of the photo is placed at (screenX, screenY).
  focusX: 0.55,
  focusY: 0.33,
  screenX: 0.6,
  screenY: 0.36,
  maxPixels: 4_000_000, // cap on canvas size, keeps big retina screens smooth
};

type Props = { src: string; alt: string };

export default function ParticlePhoto({ src, alt }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0; // css px
    let H = 0;
    let dpr = 1;
    let n = 0;
    // particle state in flat typed arrays: home, position, velocity, colour
    let hx = new Float32Array(0);
    let hy = new Float32Array(0);
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let col = new Uint32Array(0);
    let frame: ImageData | null = null;
    let buf32 = new Uint32Array(0);

    let pointer: { x: number; y: number } | null = null;
    let raf = 0;
    let last = 0;
    let acc = 0;
    let stillMoving = true;
    let disposed = false;

    const img = new Image();
    img.decoding = "async";
    img.src = src;

    function build(scatter: boolean) {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      if (!W || !H || !img.complete || !img.naturalWidth) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(CFG.maxPixels / (W * H)));
      dpr = Math.max(1, dpr);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);

      const cols = Math.floor(W / CFG.gap);
      const rows = Math.floor(H / CFG.gap);
      // Sample the photo at one pixel per dot (drawImage averages the colours).
      const sample = document.createElement("canvas");
      sample.width = cols;
      sample.height = rows;
      const sctx = sample.getContext("2d", { willReadFrequently: true })!;
      // cover-fit the photo into the canvas box, keeping the focus point in view
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const br = cols / rows;
      let sw = iw;
      let sh = ih;
      if (iw / ih > br) sw = sh * br;
      else sh = sw / br;
      const clamp = (v: number, max: number) => Math.min(Math.max(v, 0), max);
      const sx = clamp(CFG.focusX * iw - CFG.screenX * sw, iw - sw);
      const sy = clamp(CFG.focusY * ih - CFG.screenY * sh, ih - sh);
      sctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const data = sctx.getImageData(0, 0, cols, rows).data;

      n = cols * rows;
      hx = new Float32Array(n);
      hy = new Float32Array(n);
      px = new Float32Array(n);
      py = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      col = new Uint32Array(n);
      const ox = (W - cols * CFG.gap) / 2 + CFG.gap / 2;
      const oy = (H - rows * CFG.gap) / 2 + CFG.gap / 2;
      for (let r = 0, k = 0; r < rows; r++)
        for (let c = 0; c < cols; c++, k++) {
          // snap homes to whole device pixels so the settled grid is perfectly even
          hx[k] = Math.round((ox + c * CFG.gap) * dpr) / dpr;
          hy[k] = Math.round((oy + r * CFG.gap) * dpr) / dpr;
          const d = k * 4;
          col[k] = (255 << 24) | (data[d + 2] << 16) | (data[d + 1] << 8) | data[d];
          if (scatter) {
            // start loosely scattered, mostly below, then drift into place
            px[k] = hx[k] + (Math.random() - 0.5) * W * 0.3;
            py[k] = hy[k] + (Math.random() - 0.2) * H * 0.3;
          } else {
            px[k] = hx[k];
            py[k] = hy[k];
          }
        }
      frame = ctx.createImageData(canvas.width, canvas.height);
      buf32 = new Uint32Array(frame.data.buffer);
      draw();
    }

    function step() {
      const R = CFG.radius;
      const R2 = R * R;
      let moving = false;
      for (let k = 0; k < n; k++) {
        let ax = (hx[k] - px[k]) * CFG.spring;
        let ay = (hy[k] - py[k]) * CFG.spring;
        if (pointer) {
          const dx = px[k] - pointer.x;
          const dy = py[k] - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / R) * CFG.push;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }
        }
        vx[k] = (vx[k] + ax) * CFG.damping;
        vy[k] = (vy[k] + ay) * CFG.damping;
        px[k] += vx[k];
        py[k] += vy[k];
        if (!moving && (Math.abs(vx[k]) > 0.02 || Math.abs(vy[k]) > 0.02 || Math.abs(hx[k] - px[k]) > 0.1 || Math.abs(hy[k] - py[k]) > 0.1))
          moving = true;
      }
      return moving;
    }

    function draw() {
      if (!frame) return;
      buf32.fill(0);
      const cw = canvas.width;
      const ch = canvas.height;
      const s = Math.max(1, Math.round(CFG.dot * dpr));
      for (let k = 0; k < n; k++) {
        const x0 = Math.round(px[k] * dpr) - (s >> 1);
        const y0 = Math.round(py[k] * dpr) - (s >> 1);
        if (x0 < 0 || y0 < 0 || x0 + s > cw || y0 + s > ch) continue;
        const c = col[k];
        let row = y0 * cw + x0;
        for (let y = 0; y < s; y++, row += cw) for (let x = 0; x < s; x++) buf32[row + x] = c;
      }
      ctx.putImageData(frame, 0, 0);
    }

    function loop(now: number) {
      raf = 0;
      // fixed 60 Hz steps, so the feel is the same on any screen
      acc += Math.min(100, now - last);
      last = now;
      // A frame can arrive before a full step is due (fast screens); keep the
      // last step's answer so the loop doesn't stop while dots are still moving.
      while (acc >= 16.67) {
        stillMoving = step();
        acc -= 16.67;
      }
      draw();
      if (stillMoving || pointer) wake();
    }

    function wake() {
      // With reduced motion the entrance is skipped (see build), but dots still
      // respond to the visitor's own pointer.
      stillMoving = true;
      if (raf || disposed) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }

    // Tracked at window level, so the dots always settle once the pointer
    // is outside the photo, however quickly it left.
    function setPointer(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      if (!inside && !pointer) return;
      pointer = inside ? { x, y } : null;
      wake();
    }
    const clearPointer = () => {
      pointer = null;
      wake();
    };
    // A tap on a phone gives a short burst instead of a drag.
    const onDown = (e: PointerEvent) => {
      setPointer(e);
      if (e.pointerType !== "mouse") setTimeout(clearPointer, 250);
    };

    // The drift-in plays on the first visit only; coming back to the home page
    // in the same browser session, the photo just fades in.
    let firstVisit = true;
    try {
      firstVisit = !sessionStorage.getItem("dots-seen");
    } catch {}

    const onLoad = () => {
      build(!reduced && firstVisit);
      try {
        sessionStorage.setItem("dots-seen", "1");
      } catch {}
      wake();
    };
    img.addEventListener("load", onLoad, { once: true });
    if (img.complete && img.naturalWidth) onLoad();

    const ro = new ResizeObserver(() => {
      if (img.complete && img.naturalWidth && (canvas.clientWidth !== W || canvas.clientHeight !== H)) {
        build(false);
        wake();
      }
    });
    ro.observe(canvas);
    window.addEventListener("pointermove", setPointer, { passive: true });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointercancel", clearPointer);
    document.addEventListener("mouseleave", clearPointer);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", setPointer);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointercancel", clearPointer);
      document.removeEventListener("mouseleave", clearPointer);
    };
  }, [src]);

  return (
    <div className="home-bg">
      <canvas ref={canvasRef} className="photo-canvas" role="img" aria-label={alt} />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="photo-canvas" />
      </noscript>
    </div>
  );
}
