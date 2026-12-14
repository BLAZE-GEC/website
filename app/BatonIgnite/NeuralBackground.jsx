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

    const FLOCK_SLOTS = [
      { back: 46, side: 0, scale: 0.084, ease: 0.095, leader: true, trail: true },
      { back: 78, side: -28, scale: 0.072, ease: 0.078, leader: false, trail: false },
      { back: 94, side: 26, scale: 0.076, ease: 0.072, leader: false, trail: true },
      { back: 122, side: -10, scale: 0.074, ease: 0.062, leader: false, trail: false },
      { back: 146, side: -38, scale: 0.066, ease: 0.054, leader: false, trail: false },
      { back: 160, side: 20, scale: 0.068, ease: 0.048, leader: false, trail: true },
    ];

    const flockHeading = { x: 1, y: -0.25, angle: -0.25 };
    const flockPlanes = FLOCK_SLOTS.map((slot, idx) => ({
      ...slot,
      x: width * 0.28 - idx * 36,
      y: height * 0.34 + idx * 14,
      angle: -0.25,
      phase: idx * 1.15,
      history: [],
    }));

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

    const drawFrame = (now = performance.now()) => {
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

      // Second background layer outside spacious neural zones:
      // 1 orange lead origami plane + 5 crisp white follower planes chasing cursor
      if (!reducedMotion) {
        const t = now * 0.001;
        const inNonNeuralPointer = pointer.active && !pointerZone && pointer.x >= 0 && pointer.y >= 0;
        const anchorX = inNonNeuralPointer
          ? pointer.x
          : width * (0.5 + 0.32 * Math.sin(t * 0.36));
        const anchorY = inNonNeuralPointer
          ? pointer.y
          : height * (0.48 + 0.26 * Math.cos(t * 0.27));

        const lead = flockPlanes[0];
        const toAnchorX = anchorX - lead.x;
        const toAnchorY = anchorY - lead.y;
        const anchorDist = Math.hypot(toAnchorX, toAnchorY);

        if (anchorDist > 6) {
          const nx = toAnchorX / anchorDist;
          const ny = toAnchorY / anchorDist;
          flockHeading.x += (nx - flockHeading.x) * 0.09;
          flockHeading.y += (ny - flockHeading.y) * 0.09;
          const mag = Math.hypot(flockHeading.x, flockHeading.y) || 1;
          flockHeading.x /= mag;
          flockHeading.y /= mag;
          flockHeading.angle = Math.atan2(flockHeading.y, flockHeading.x);
        }

        const perpX = -flockHeading.y;
        const perpY = flockHeading.x;

        for (let i = 0; i < flockPlanes.length; i++) {
          const p = flockPlanes[i];
          const bobSide = Math.sin(t * 2.1 + p.phase) * 7;
          const bobBack = Math.cos(t * 1.7 + p.phase) * 5;
          const targetX = anchorX - flockHeading.x * (p.back + bobBack) + perpX * (p.side + bobSide);
          const targetY = anchorY - flockHeading.y * (p.back + bobBack) + perpY * (p.side + bobSide);

          const dx = targetX - p.x;
          const dy = targetY - p.y;
          const vx = dx * p.ease;
          const vy = dy * p.ease;
          p.x += vx;
          p.y += vy;

          const speed = Math.hypot(vx, vy);
          const targetAngle =
            speed > 0.22 ? Math.atan2(vy, vx) : flockHeading.angle;
          let angleDiff = targetAngle - p.angle;
          while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
          while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
          p.angle += angleDiff * 0.16;

          if (p.trail) {
            const tailDist = 110 * p.scale;
            const tx = p.x - Math.cos(p.angle) * tailDist;
            const ty = p.y - Math.sin(p.angle) * tailDist;
            const last = p.history[p.history.length - 1];
            if (!last || Math.hypot(tx - last.x, ty - last.y) >= 4) {
              p.history.push({ x: tx, y: ty, born: now });
            }
            while (p.history.length > 0 && (now - p.history[0].born > 1250 || p.history.length > 26)) {
              p.history.shift();
            }
          }
        }

        // Clip cleanly ONLY outside spacious neural zones
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, width, height);
        for (let i = 0; i < zoneRects.length; i++) {
          const r = zoneRects[i];
          ctx.rect(r.left, r.top, r.width, r.height);
        }
        ctx.clip("evenodd");

        // Dashed contrails behind selected squadron planes
        ctx.save();
        ctx.setLineDash([4, 5]);
        for (let i = 0; i < flockPlanes.length; i++) {
          const p = flockPlanes[i];
          if (!p.trail || p.history.length < 2) continue;
          ctx.beginPath();
          ctx.moveTo(p.history[0].x, p.history[0].y);
          for (let k = 1; k < p.history.length; k++) {
            ctx.lineTo(p.history[k].x, p.history[k].y);
          }
          ctx.strokeStyle = p.leader
            ? "rgba(255, 138, 66, 0.52)"
            : "rgba(219, 234, 254, 0.34)";
          ctx.lineWidth = p.leader ? 1.4 : 1.1;
          ctx.stroke();
        }
        ctx.restore();

        // Draw followers first, orange leader crisp on top
        for (let i = flockPlanes.length - 1; i >= 0; i--) {
          const p = flockPlanes[i];
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.scale(p.scale, p.scale);
          ctx.translate(-180, -90);

          const drawFacet = (pts, fillStyle, strokeStyle) => {
            ctx.beginPath();
            ctx.moveTo(pts[0][0], pts[0][1]);
            for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
            ctx.closePath();
            ctx.fillStyle = fillStyle;
            ctx.fill();
            if (strokeStyle) {
              ctx.lineJoin = "round";
              ctx.lineWidth = 4;
              ctx.strokeStyle = strokeStyle;
              ctx.stroke();
            }
          };

          if (p.leader) {
            // Red-orange faceted leader origami plane
            drawFacet([[350, 82], [28, 22], [92, 86]], "#FF7B2E", "rgba(255, 180, 125, 0.55)");
            drawFacet([[350, 82], [92, 86], [72, 138]], "#A83606");
            drawFacet([[350, 82], [72, 138], [118, 112]], "#E55312");
            drawFacet([[350, 82], [118, 112], [10, 164]], "#FF9854");
          } else {
            // Crisp white & cool-blue folded paper follower planes
            drawFacet([[350, 82], [28, 22], [92, 86]], "#EFF6FF", "rgba(255, 255, 255, 0.45)");
            drawFacet([[350, 82], [92, 86], [72, 138]], "#8DA7D4");
            drawFacet([[350, 82], [72, 138], [118, 112]], "#CBD9F2");
            drawFacet([[350, 82], [118, 112], [10, 164]], "#FFFFFF");
          }

          // Sharp center fold spine
          ctx.beginPath();
          ctx.moveTo(92, 86);
          ctx.lineTo(350, 82);
          ctx.lineCap = "round";
          ctx.lineWidth = 5;
          ctx.strokeStyle = p.leader ? "#FFF3E2" : "#FFFFFF";
          ctx.stroke();

          ctx.restore();
        }

        ctx.restore();
      }
    };

    let rafId = 0;
    const loop = (now) => {
      drawFrame(now);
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
      drawFrame(performance.now());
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

    drawFrame(performance.now());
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
