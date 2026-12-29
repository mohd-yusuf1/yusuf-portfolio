import { useEffect, useRef } from 'react';
import './Silk.css';

// [middle, amplitude, thickness, direction] of each ribbon
const BANDS = {
  hero: [[0.72, 0.24, 0.2, 1], [0.34, 0.2, 0.12, -1]],
  contact: [[0.6, 0.2, 0.16, 1], [0.35, 0.26, 0.1, -1]],
};

const PHASE = 9;
const LINE_COUNT = 54;
const STEPS = 72;

function drawRibbon(canvas, band, index) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;

  const ratio = Math.min(1.5, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);

  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.globalCompositeOperation = 'lighter';

  const ink = ctx.createLinearGradient(0, 0, width, 0);
  ink.addColorStop(0, 'rgba(37,99,235,0)');
  ink.addColorStop(0.3, 'rgba(37,99,235,0.5)');
  ink.addColorStop(0.62, 'rgba(125,184,255,0.85)');
  ink.addColorStop(0.85, 'rgba(37,99,235,0.6)');
  ink.addColorStop(1, 'rgba(37,99,235,0.15)');
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1;

  const [middle, amplitude, thickness, direction] = band;

  for (let line = 0; line < LINE_COUNT; line += 1) {
    const k = line / (LINE_COUNT - 1);
    ctx.globalAlpha = 0.07 + 0.5 * k ** 5 + 0.12 * (1 - k) ** 6;
    ctx.beginPath();
    for (let step = 0; step <= STEPS; step += 1) {
      const u = step / STEPS;
      const slope = direction * (0.22 - u * 0.42);
      const sway =
        amplitude * Math.sin(u * 5.2 + PHASE * 0.22 + index * 2 + k * 0.9) * (0.35 + u * 0.65);
      const twist = thickness * (k - 0.5) * Math.sin(u * 3.4 - PHASE * 0.17 + index + 0.6);
      const y = height * (middle + slope + sway + twist);
      if (step === 0) ctx.moveTo(0, y);
      else ctx.lineTo(u * width, y);
    }
    ctx.stroke();
  }
}

// Each ribbon is drawn once per size. Only a CSS transform moves it, because
// redrawing every frame made the page lag.
export default function Silk({ variant }) {
  const canvases = useRef([]);

  useEffect(() => {
    let timer;
    const drawAll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        BANDS[variant].forEach((band, i) => {
          if (canvases.current[i]) drawRibbon(canvases.current[i], band, i);
        });
      }, 60);
    };

    const observer = new ResizeObserver(drawAll);
    observer.observe(canvases.current[0]);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [variant]);

  return (
    <div className={`silk silk-${variant}`} aria-hidden="true">
      {BANDS[variant].map((band, i) => (
        <canvas
          key={band[0]}
          ref={(el) => {
            canvases.current[i] = el;
          }}
        />
      ))}
    </div>
  );
}
