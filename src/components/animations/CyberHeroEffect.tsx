import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

type Comet = {
  t: number;
  speed: number;
  trail: number;
  width: number;
  brightness: number;
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
};

function quadPoint(
  t: number,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
) {
  const mt = 1 - t;
  return {
    x: mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
    y: mt * mt * y0 + 2 * mt * t * cy + t * t * y1,
  };
}

function createComet(width: number, height: number): Comet {
  const startSide = Math.random();
  const x0 = -width * 0.1 + startSide * width * 0.3;
  const y0 = height * (0.85 + Math.random() * 0.2);
  const x1 = width * (0.7 + Math.random() * 0.35);
  const y1 = -height * (0.05 + Math.random() * 0.15);
  const cx = width * (0.2 + Math.random() * 0.5);
  const cy = height * (0.1 + Math.random() * 0.4);

  return {
    t: Math.random() * 0.15,
    speed: 0.0015 + Math.random() * 0.003,
    trail: 0.06 + Math.random() * 0.12,
    width: 1 + Math.random() * 2,
    brightness: 0.5 + Math.random() * 0.5,
    x0,
    y0,
    cx,
    cy,
    x1,
    y1,
  };
}

function drawComet(ctx: CanvasRenderingContext2D, comet: Comet) {
  const headT = comet.t;
  const tailT = Math.max(0, headT - comet.trail);
  const steps = 20;

  const head = quadPoint(
    headT,
    comet.x0,
    comet.y0,
    comet.cx,
    comet.cy,
    comet.x1,
    comet.y1,
  );
  const tail = quadPoint(
    tailT,
    comet.x0,
    comet.y0,
    comet.cx,
    comet.cy,
    comet.x1,
    comet.y1,
  );

  const gradient = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
  gradient.addColorStop(0, 'rgba(255,255,255,0)');
  gradient.addColorStop(0.35, `rgba(200,220,255,${comet.brightness * 0.15})`);
  gradient.addColorStop(0.7, `rgba(220,235,255,${comet.brightness * 0.45})`);
  gradient.addColorStop(1, `rgba(255,255,255,${comet.brightness * 0.9})`);

  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const t = tailT + ((headT - tailT) * i) / steps;
    const p = quadPoint(t, comet.x0, comet.y0, comet.cx, comet.cy, comet.x1, comet.y1);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }

  ctx.strokeStyle = gradient;
  ctx.lineWidth = comet.width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowBlur = 14;
  ctx.shadowColor = `rgba(180,210,255,${comet.brightness * 0.6})`;
  ctx.stroke();
  ctx.shadowBlur = 0;
}

export function CyberHeroEffect() {
  const reduceMotion = useReducedMotion();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let comets: Comet[] = [];

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width;
      canvas.height = height;

      const count = Math.max(8, Math.floor(width / 120));
      comets = Array.from({ length: count }, () => createComet(width, height));
    };

    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(host);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < comets.length; i++) {
        const comet = comets[i];

        if (!reduceMotion) {
          comet.t += comet.speed;
        }

        drawComet(ctx, comet);

        if (!reduceMotion && comet.t > 1 + comet.trail) {
          comets[i] = createComet(width, height);
        }
      }
    };

    const animate = () => {
      drawFrame();
      rafId = requestAnimationFrame(animate);
    };

    drawFrame();
    if (!reduceMotion) rafId = requestAnimationFrame(animate);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [reduceMotion]);

  return (
    <div
      ref={hostRef}
      className="pointer-events-none absolute inset-0 overflow-hidden bg-surface"
      aria-hidden="true"
    >
      <div className="hero-gradient-layer absolute inset-0" />
      <div className="hero-glow-layer absolute inset-0" />

      <canvas ref={canvasRef} className="absolute inset-0 mix-blend-screen" />

      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
