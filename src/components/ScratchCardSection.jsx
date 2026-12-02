import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RoyalDivider } from './RoyalOrnaments.jsx';

const CANVAS_SIZE = 340;
const REVEAL_THRESHOLD = 0.38;

// Classic symmetrical heart curve centered at (170, 170) inside a 340x340 viewport.
// Shared identically between the SVG reveal card and the Canvas scratch foil.
function traceHeartBezier(ctx, scale = 1) {
  const cx = 170;
  const cy = 172;
  const sx = (x) => cx + (x - cx) * scale;
  const sy = (y) => cy + (y - cy) * scale;

  ctx.beginPath();
  ctx.moveTo(sx(170), sy(78));
  ctx.bezierCurveTo(sx(146), sy(30), sx(82), sy(22), sx(46), sy(54));
  ctx.bezierCurveTo(sx(12), sy(84), sx(14), sy(146), sx(52), sy(194));
  ctx.bezierCurveTo(sx(92), sy(246), sx(146), sy(286), sx(170), sy(314));
  ctx.bezierCurveTo(sx(194), sy(286), sx(248), sy(246), sx(288), sy(194));
  ctx.bezierCurveTo(sx(326), sy(146), sx(328), sy(84), sx(294), sy(54));
  ctx.bezierCurveTo(sx(258), sy(22), sx(194), sy(30), sx(170), sy(78));
  ctx.closePath();
}

export default function ScratchCardSection() {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const heartPixelCountRef = useRef(1);
  const scratchCheckCounterRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);

  const initFoilCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    ctx.save();
    traceHeartBezier(ctx, 1);
    ctx.clip();

    // Rich brushed metallic gold gradient
    const foilGrad = ctx.createLinearGradient(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    foilGrad.addColorStop(0, '#E8CB78');
    foilGrad.addColorStop(0.28, '#C89B3C');
    foilGrad.addColorStop(0.55, '#F5DF9A');
    foilGrad.addColorStop(0.8, '#B68627');
    foilGrad.addColorStop(1, '#DFBE69');
    ctx.fillStyle = foilGrad;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Subtle metallic foil texture lines
    ctx.strokeStyle = 'rgba(255, 250, 228, 0.18)';
    ctx.lineWidth = 1;
    for (let i = -CANVAS_SIZE; i < CANVAS_SIZE * 2; i += 9) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - CANVAS_SIZE * 0.45, CANVAS_SIZE);
      ctx.stroke();
    }

    // Subtle engraved inner border & prompt text
    traceHeartBezier(ctx, 0.91);
    ctx.strokeStyle = 'rgba(92, 22, 38, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#4A1220';
    ctx.textAlign = 'center';
    ctx.font = '600 15px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('SCRATCH GENTLY', CANVAS_SIZE / 2, CANVAS_SIZE / 2 - 4);
    ctx.font = 'italic 14px "Lora", Georgia, serif';
    ctx.fillText('to reveal our date', CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 20);

    ctx.restore();

    // Count total opaque heart pixels once for accurate percentage calculation
    const data = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
    let totalOpaque = 0;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] > 20) totalOpaque += 1;
    }
    heartPixelCountRef.current = Math.max(totalOpaque, 1);
    setIsRevealed(false);
  }, []);

  useEffect(() => {
    initFoilCanvas();
  }, [initFoilCanvas]);

  const measureScratchedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
    let remaining = 0;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] > 20) remaining += 1;
    }

    const total = heartPixelCountRef.current;
    const scratched = Math.max(0, total - remaining);
    const ratio = Math.min(1, scratched / total);

    if (ratio >= REVEAL_THRESHOLD) {
      setIsRevealed(true);
    }
  }, []);

  const getPointerPosition = (event) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_SIZE / rect.width;
    const scaleY = CANVAS_SIZE / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  };

  const scratchAtPoint = (point) => {
    const canvas = canvasRef.current;
    if (!canvas || !point || isRevealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.save();
    traceHeartBezier(ctx, 1);
    ctx.clip();

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 42;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(point.x, point.y, 21, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = point;

    scratchCheckCounterRef.current += 1;
    if (scratchCheckCounterRef.current % 4 === 0) {
      measureScratchedRatio();
    }
  };

  const handlePointerDown = (event) => {
    if (isRevealed) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    const pos = getPointerPosition(event);
    scratchAtPoint(pos);
  };

  const handlePointerMove = (event) => {
    if (!isDrawingRef.current || isRevealed) return;
    const pos = getPointerPosition(event);
    scratchAtPoint(pos);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    measureScratchedRatio();
  };

  return (
    <section id="scratch-card" className="section-block section-block--cream">
      <div className="section-container scratch-section-inner">
        <p className="section-kicker">A LITTLE SURPRISE</p>
        <h2 className="section-heading">Scratch My Heart</h2>
        <RoyalDivider className="section-divider" />
        <p className="section-description">
          A little surprise is waiting for you. Scratch the golden heart to
          discover our special day.
        </p>

        <div className="heart-scratch-stage">
          <div
            className={`heart-reveal-card ${
              isRevealed ? 'heart-reveal-card--revealed' : ''
            }`}
          >
            {/* Heart-shaped reveal background SVG */}
            <svg
              className="heart-card-bg-svg"
              viewBox="0 0 340 340"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heartRevealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6D192E" />
                  <stop offset="55%" stopColor="#521121" />
                  <stop offset="100%" stopColor="#3B0B17" />
                </linearGradient>
              </defs>
              <path
                d="M170 78 C146 30 82 22 46 54 C12 84 14 146 52 194 C92 246 146 286 170 314 C194 286 248 246 288 194 C326 146 328 84 294 54 C258 22 194 30 170 78 Z"
                fill="url(#heartRevealGrad)"
                stroke="#D4AF37"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M170 78 C146 30 82 22 46 54 C12 84 14 146 52 194 C92 246 146 286 170 314 C194 286 248 246 288 194 C326 146 328 84 294 54 C258 22 194 30 170 78 Z"
                transform="translate(170 172) scale(0.91) translate(-170 -172)"
                fill="none"
                stroke="#F2D78B"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>

            {/* Revealed Date Content */}
            <div className="heart-date-content">
              <p className="heart-date-kicker">OUR SPECIAL DAY</p>
              <p className="heart-date-day">12</p>
              <p className="heart-date-month">DECEMBER</p>
              <p className="heart-date-year">2026</p>
            </div>

            {/* Golden Scratch Foil Canvas */}
            <canvas
              ref={canvasRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              className={`heart-foil-canvas ${
                isRevealed ? 'heart-foil-canvas--hidden' : ''
              }`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              aria-label="Golden scratch heart foil"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
