"use client";

import { useEffect, useRef } from "react";

const NEURAL_LINE_PALETTE = [
  { r: 168, g: 85, b: 247 }, // #A855F7 electric purple
  { r: 157, g: 78, b: 221 }, // #9D4EDD purple
  { r: 139, g: 92, b: 246 }, // #8B5CF6 deep violet
  { r: 192, g: 132, b: 252 }, // #C084FC lavender
  { r: 168, g: 85, b: 247 },
  { r: 127, g: 162, b: 240 }, // #7FA2F0 baton ice blue
  { r: 242, g: 107, b: 29 }, // #F26B1D ignite orange accent
];

export function NeuralNetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const motionQuery =
      typeof window !== "undefined" && window.matchMedia
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    let reducedMotion = motionQuery ? motionQuery.matches : false;

    let width = window.innerWidth || 1280;
    let height = window.innerHeight || 800;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let spaciousEls = [];

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      active: false,
      activeZoneEnergy: 0,
    };

    const createNodes = (w, h) => {
      const targetCount = Math.min(96, Math.max(52, Math.round((w * h) / 13500)));
      return Array.from({ length: targetCount }, (_, i) => {
        const tone = NEURAL_LINE_PALETTE[i % NEURAL_LINE_PALETTE.length];
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.72,
          vy: (Math.random() - 0.5) * 0.72,
          radius: 1.5 + Math.random() * 1.15,
          phase: Math.random() * Math.PI * 2,
          tone,
        };
      });
    };

    let nodes = createNodes(width, height);

    const refreshSpaciousEls = () => {
      spaciousEls = Array.from(
        document.querySelectorAll(".b .bd, .b .plane-transit, .b .cs-neural")
      );
    };

    const resize = () => {
      width = window.innerWidth || 1280;
      height = window.innerHeight || 800;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
      refreshSpaciousEls();
    };

    resize();

    const getVisibleZoneRects = () => {
      if (!spaciousEls.length) refreshSpaciousEls();
      const rects = [];
      for (let i = 0; i < spaciousEls.length; i++) {
        const r = spaciousEls[i].getBoundingClientRect();
        if (r.bottom >= -40 && r.top <= height + 40 && r.width > 0 && r.height > 0) {
          rects.push(r);
        }
      }
      return rects;
    };

    const getZoneAt = (x, y, rects) => {
      for (let i = 0; i < rects.length; i++) {
        const r = rects[i];
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
          return r;
        }
      }
      return null;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const zoneRects = getVisibleZoneRects();
      const pointerZone =
        pointer.active && !reducedMotion
          ? getZoneAt(pointer.targetX, pointer.targetY, zoneRects)
          : null;

      if (!reducedMotion) {
        if (pointer.active) {
          pointer.x += (pointer.targetX - pointer.x) * 0.18;
          pointer.y += (pointer.targetY - pointer.y) * 0.18;
        }
        pointer.activeZoneEnergy += ((pointerZone ? 1 : 0) - pointer.activeZoneEnergy) * 0.1;
      } else {
        pointer.activeZoneEnergy = 0;
      }

      const activeRect = pointerZone || getZoneAt(pointer.x, pointer.y, zoneRects);
      const motionPower = pointer.activeZoneEnergy;
      const linkRadius = Math.min(185, Math.max(135, width * 0.145));
      const cursorRadius = 195;

      // Move nodes only inside the spacious area currently hovered by the cursor
      if (!reducedMotion && motionPower > 0.01 && activeRect) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          if (
            n.y < activeRect.top - 24 ||
            n.y > activeRect.bottom + 24 ||
            n.x < activeRect.left ||
            n.x > activeRect.right
          ) {
            continue;
          }

          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 14 && dist < cursorRadius) {
            const pull = ((cursorRadius - dist) / cursorRadius) * 0.045 * motionPower;
            n.x += (dx / dist) * pull * 7;
            n.y += (dy / dist) * pull * 7;
          }

          n.x += n.vx * motionPower;
          n.y += n.vy * motionPower;

          if (n.x < -30) n.x = width + 30;
          else if (n.x > width + 30) n.x = -30;
          if (n.y < activeRect.top - 24) n.y = activeRect.bottom + 22;
          else if (n.y > activeRect.bottom + 24) n.y = activeRect.top - 22;
        }
      }

      const nodeZones = nodes.map((n) => getZoneAt(n.x, n.y, zoneRects));

      // Neural lines: purple primary + baton blue & orange accents
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const aZone = nodeZones[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist > linkRadius) continue;

          const bZone = nodeZones[j];
          const inSpacious = Boolean(aZone || bZone);
          const bothSpacious = Boolean(aZone && bZone);
          const proximity = 1 - dist / linkRadius;

          let cursorBoost = 0;
          if (inSpacious && motionPower > 0.01 && activeRect) {
            const da = Math.hypot(a.x - pointer.x, a.y - pointer.y);
            const db = Math.hypot(b.x - pointer.x, b.y - pointer.y);
            const near = Math.max(0, 1 - Math.min(da, db) / cursorRadius);
            cursorBoost = near * motionPower;
          }

          const baseAlpha = bothSpacious
            ? 0.44
            : inSpacious
              ? 0.28
              : 0.16;
          const alpha = Math.min(0.78, proximity * baseAlpha + cursorBoost * proximity * 0.34);

          const mr = Math.round((a.tone.r + b.tone.r) * 0.5);
          const mg = Math.round((a.tone.g + b.tone.g) * 0.5);
          const mb = Math.round((a.tone.b + b.tone.b) * 0.5);

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${mr}, ${mg}, ${mb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = (inSpacious ? 1.0 : 0.75) + cursorBoost * 0.75;
          ctx.stroke();
        }
      }

      // Direct cursor filaments in spacious zones without radial glow
      if (!reducedMotion && motionPower > 0.02 && activeRect) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          if (!nodeZones[i]) continue;
          const dist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (dist > cursorRadius) continue;
          const p = (1 - dist / cursorRadius) * motionPower;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(n.x, n.y);
          ctx.strokeStyle = `rgba(${n.tone.r}, ${n.tone.g}, ${n.tone.b}, ${(p * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.9 + p * 0.7;
          ctx.stroke();
        }
      }

      // Crisp white neural points
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const inSpacious = Boolean(nodeZones[i]);
        let nearBoost = 0;
        if (inSpacious && motionPower > 0.01 && activeRect) {
          const dist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (dist < cursorRadius) {
            nearBoost = (1 - dist / cursorRadius) * motionPower;
          }
        }

        const r = inSpacious ? n.radius + nearBoost * 0.75 : n.radius * 0.85;
        const pointAlpha = inSpacious ? 0.84 + nearBoost * 0.16 : 0.24;

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${pointAlpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    let rafId = 0;
    const loop = () => {
      drawFrame();
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const handlePointerMove = (e) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
      cancelAnimationFrame(rafId);
      drawFrame();
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", resize);
    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener("change", handleMotionChange);
    }

    drawFrame();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", resize);
      if (motionQuery && motionQuery.removeEventListener) {
        motionQuery.removeEventListener("change", handleMotionChange);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="neural-bg" aria-hidden="true" />;
}
