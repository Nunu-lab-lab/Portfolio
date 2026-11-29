import { useEffect, useRef, useState } from "react";

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number };

const COLS = 40;
const ROWS = 24;
const RADIUS = 110;
const PUSH = 6000;

function SpringField() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hudRef = useRef<HTMLSpanElement>(null);
  const params = useRef({ stiffness: 170, damping: 14 });

  const [stiffness, setStiffness] = useState(170);
  const [damping, setDamping] = useState(14);
  const [reduce] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    params.current = { stiffness, damping };
  }, [stiffness, damping]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const ctx = canvas.getContext("2d")!;
    const hud = hudRef.current;

    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let last = 0;
    let frames = 0;
    let acc = 0;
    let work = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = wrap.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const padX = 24;
      const padTop = 24;
      const padBottom = 56;
      const sx = (w - padX * 2) / (COLS - 1);
      const sy = (h - padTop - padBottom) / (ROWS - 1);

      dots = [];
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const hx = padX + c * sx;
          const hy = padTop + r * sy;
          dots.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0 });
        }
      }
    };

    const step = (dt: number) => {
      const { stiffness: k, damping: c } = params.current;
      for (const d of dots) {
        let fx = -k * (d.x - d.hx) - c * d.vx;
        let fy = -k * (d.y - d.hy) - c * d.vy;

        if (pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < RADIUS && dist > 0.001) {
            const f = (1 - dist / RADIUS) * PUSH;
            fx += (dx / dist) * f;
            fy += (dy / dist) * f;
          }
        }

        d.vx += fx * dt;
        d.vy += fy * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const near = Math.max(0, 1 - Math.hypot(d.x - pointer.x, d.y - pointer.y) / RADIUS);
        ctx.fillStyle = near > 0.6 ? "#B98CFF" : near > 0.15 ? "#A79FB8" : "#463D57";
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.4 + near * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const raw = (t - last) / 1000;
      const dt = Math.min(raw, 1 / 30);
      last = t;

      const t0 = performance.now();
      step(dt);
      draw();
      work += performance.now() - t0;

      frames++;
      acc += raw;
      if (acc >= 0.5 && hud) {
        hud.textContent = `${Math.round(frames / acc)} fps · ${(work / frames).toFixed(1)} ms`;
        frames = 0;
        acc = 0;
        work = 0;
      }
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = pointer.y = -9999;
    };

    build();
    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw();
    });
    ro.observe(wrap);

    if (reduce) {
      draw(); // static grid, no physics
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver(([entry]) => {
      entry.isIntersecting ? start() : stop();
    });
    io.observe(wrap);

    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);
    canvas.addEventListener("pointerup", onLeave);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
      canvas.removeEventListener("pointerup", onLeave);
    };
  }, [reduce]);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive dot field that reacts to the pointer"
        className="absolute inset-0 h-full w-full touch-none"
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line bg-surface/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.06em] text-fg-dim backdrop-blur-md">
        <label className="flex items-center gap-2">
          Stiffness
          <input
            type="range"
            min={40}
            max={400}
            value={stiffness}
            disabled={reduce}
            onChange={(e) => setStiffness(Number(e.target.value))}
            className="w-20 accent-signal"
          />
        </label>
        <label className="flex items-center gap-2">
          Damping
          <input
            type="range"
            min={4}
            max={40}
            value={damping}
            disabled={reduce}
            onChange={(e) => setDamping(Number(e.target.value))}
            className="w-20 accent-signal"
          />
        </label>
        <span ref={hudRef} className="ml-auto text-signal">
          {reduce ? "static" : "-- fps"}
        </span>
      </div>
    </div>
  );
}

export default SpringField;