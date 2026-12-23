import { useEffect, useRef } from 'react';
import type { Theme } from '../data/portfolio';

interface TechCanvasProps {
  theme: Theme;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  cyan: boolean;
}

export default function TechCanvas({ theme }: TechCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let t = 0;
    const mouse = { x: -1000, y: -1000 };
    const nodes: NodePoint[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.max(Math.floor((width * height) / 16000), 38), 78);
      nodes.length = 0;
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.48,
          vy: (Math.random() - 0.5) * 0.48,
          r: Math.random() * 1.9 + 1.2,
          phase: Math.random() * Math.PI * 2,
          cyan: i % 3 === 0,
        });
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const drawWaves = (isDark: boolean) => {
      const waveConfigs = [
        { amp: 28, freq: 0.0042, speed: 0.011, yRatio: 0.72, alpha: isDark ? 0.16 : 0.14 },
        { amp: 36, freq: 0.0034, speed: -0.008, yRatio: 0.79, alpha: isDark ? 0.12 : 0.11 },
        { amp: 20, freq: 0.0055, speed: 0.015, yRatio: 0.85, alpha: isDark ? 0.1 : 0.09 },
      ];
      const strokeRgb = isDark ? '96, 165, 250' : '30, 64, 175';

      for (const wc of waveConfigs) {
        ctx.beginPath();
        const baseY = height * wc.yRatio;
        for (let x = 0; x <= width; x += 24) {
          const y =
            baseY +
            Math.sin(x * wc.freq + t * wc.speed) * wc.amp +
            Math.cos(x * wc.freq * 0.6 - t * wc.speed * 0.8) * (wc.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${strokeRgb}, ${wc.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
    };

    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';

      // Flowing abstract IT signal waves along lower horizon
      drawWaves(isDark);

      const primaryRgb = isDark ? '96, 165, 250' : '30, 64, 175';
      const secondaryRgb = isDark ? '56, 189, 248' : '2, 132, 199';
      const maxDist = 155;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const pulse = 0.72 + Math.sin(t * 0.04 + n.phase) * 0.28;
        const rgb = n.cyan ? secondaryRgb : primaryRgb;

        // Soft outer halo
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(isDark ? 0.12 : 0.08) * pulse})`;
        ctx.fill();

        // Crisp core dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${(isDark ? 0.85 : 0.65) * pulse})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.28 : 0.2);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Subtle traveling data pulse along close edges
            if ((i + j) % 11 === 0 && dist < 120) {
              const p = ((t * 0.008 + i * 0.17) % 1);
              const px = n.x + (m.x - n.x) * p;
              const py = n.y + (m.y - n.y) * p;
              ctx.beginPath();
              ctx.arc(px, py, 1.8, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${secondaryRgb}, ${isDark ? 0.8 : 0.55})`;
              ctx.fill();
            }
          }
        }

        const mdx = n.x - mouse.x;
        const mdy = n.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 190) {
          const alpha = (1 - mdist / 190) * (isDark ? 0.5 : 0.34);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${secondaryRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.15;
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
