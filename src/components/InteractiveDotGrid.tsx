import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface DotState {
  ox: number;
  oy: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
}

/**
 * InteractiveDotGrid — GPU-friendly Canvas background featuring:
 * 1. Cursor Spotlight / Glow Reveal (flashlight illumination over faint grid/dots)
 * 2. Dot Repulsion / Magnetic Wave (spring-physics displacement around pointer)
 * 3. Cursor Distortion / Ripple Shockwaves (expanding water-like ripples on move & click)
 */
const InteractiveDotGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let spacing = 30;
    let dots: DotState[] = [];
    let ripples: Ripple[] = [];
    let rafId: number | null = null;
    let isDark = document.documentElement.classList.contains("dark");
    let isVisible = !document.hidden;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      lastX: -9999,
      lastY: -9999,
      lastRippleTime: 0,
    };

    const buildGrid = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      spacing = width < 768 ? 34 : 30;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;

      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({
            ox: offsetX + c * spacing,
            oy: offsetY + r * spacing,
            dx: 0,
            dy: 0,
            vx: 0,
            vy: 0,
          });
        }
      }
    };

    const spawnRipple = (x: number, y: number, maxRadius = 260, alpha = 0.55) => {
      if (reducedMotionQuery.matches) return;
      ripples.push({ x, y, radius: 8, maxRadius, alpha });
      if (ripples.length > 6) ripples.shift();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      if (pointer.lastX > -9000) {
        const moveDist = Math.hypot(e.clientX - pointer.lastX, e.clientY - pointer.lastY);
        if (moveDist > 42 && now - pointer.lastRippleTime > 110) {
          spawnRipple(e.clientX, e.clientY, 210, 0.34);
          pointer.lastRippleTime = now;
        }
      }
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      spawnRipple(e.clientX, e.clientY, 320, 0.72);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      pointer.x = touch.clientX;
      pointer.y = touch.clientY;
      pointer.active = true;
      const now = performance.now();
      if (now - pointer.lastRippleTime > 150) {
        spawnRipple(touch.clientX, touch.clientY, 200, 0.38);
        pointer.lastRippleTime = now;
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const dotColor = isDark ? "rgba(148, 163, 184, 0.16)" : "rgba(71, 85, 105, 0.14)";
      ctx.fillStyle = dotColor;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        ctx.beginPath();
        ctx.arc(d.ox, d.oy, 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = (time: number) => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      if (reducedMotionQuery.matches) {
        drawStatic();
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const hasPointer = pointer.active && pointer.x > -9000;
      const spotlightRadius = width < 768 ? 190 : 250;
      const repelRadius = width < 768 ? 115 : 155;
      const springK = 0.085;
      const damping = 0.82;

      // Subtle cursor flashlight halo
      if (hasPointer) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          spotlightRadius
        );
        if (isDark) {
          grad.addColorStop(0, "rgba(99, 102, 241, 0.12)");
          grad.addColorStop(0.45, "rgba(56, 189, 248, 0.05)");
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else {
          grad.addColorStop(0, "rgba(79, 70, 229, 0.09)");
          grad.addColorStop(0.5, "rgba(37, 99, 235, 0.035)");
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, spotlightRadius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle spotlight-revealed grid lines near pointer
        if (finePointerQuery.matches) {
          const minC = Math.max(0, Math.floor((pointer.x - spotlightRadius) / spacing));
          const maxC = Math.min(cols - 1, Math.ceil((pointer.x + spotlightRadius) / spacing));
          const minR = Math.max(0, Math.floor((pointer.y - spotlightRadius) / spacing));
          const maxR = Math.min(rows - 1, Math.ceil((pointer.y + spotlightRadius) / spacing));

          ctx.lineWidth = 0.75;
          for (let r = minR; r <= maxR; r++) {
            for (let c = minC; c <= maxC; c++) {
              const idx = r * cols + c;
              const p = dots[idx];
              if (!p) continue;
              const dist = Math.hypot(p.ox - pointer.x, p.oy - pointer.y);
              if (dist > spotlightRadius) continue;
              const reveal = Math.pow(1 - dist / spotlightRadius, 1.6);
              const lineAlpha = isDark ? 0.16 * reveal : 0.12 * reveal;
              ctx.strokeStyle = isDark
                ? `rgba(129, 140, 248, ${lineAlpha.toFixed(3)})`
                : `rgba(67, 56, 202, ${lineAlpha.toFixed(3)})`;

              if (c + 1 <= maxC) {
                const right = dots[idx + 1];
                if (right) {
                  ctx.beginPath();
                  ctx.moveTo(p.ox + p.dx, p.oy + p.dy);
                  ctx.lineTo(right.ox + right.dx, right.oy + right.dy);
                  ctx.stroke();
                }
              }
              if (r + 1 <= maxR) {
                const down = dots[idx + cols];
                if (down) {
                  ctx.beginPath();
                  ctx.moveTo(p.ox + p.dx, p.oy + p.dy);
                  ctx.lineTo(down.ox + down.dx, down.oy + down.dy);
                  ctx.stroke();
                }
              }
            }
          }
        }
      }

      // Advance active ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 6.2;
        ripples[i].alpha *= 0.962;
        if (ripples[i].radius >= ripples[i].maxRadius || ripples[i].alpha < 0.02) {
          ripples.splice(i, 1);
        }
      }

      // Update & draw each dot
      const ambientWavePhase = time * 0.0012;
      const baseAlpha = isDark ? 0.13 : 0.12;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let targetDx = 0;
        let targetDy = 0;
        let spotIntensity = 0;
        let rippleGlow = 0;

        if (hasPointer) {
          const rx = d.ox - pointer.x;
          const ry = d.oy - pointer.y;
          const distSq = rx * rx + ry * ry;

          if (distSq < spotlightRadius * spotlightRadius) {
            const dist = Math.sqrt(distSq);
            spotIntensity = Math.pow(1 - dist / spotlightRadius, 1.45);

            if (dist < repelRadius && dist > 0.5) {
              const norm = (1 - dist / repelRadius);
              const repelForce = norm * norm * 17;
              targetDx += (rx / dist) * repelForce;
              targetDy += (ry / dist) * repelForce;
            }
          }
        }

        // Apply propagating ripple wave distortion
        for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
          const rp = ripples[rIdx];
          const wx = d.ox - rp.x;
          const wy = d.oy - rp.y;
          const dist = Math.hypot(wx, wy);
          const ringDelta = Math.abs(dist - rp.radius);
          if (ringDelta < 44 && dist > 1) {
            const wave = Math.cos((ringDelta / 44) * (Math.PI / 2)) * rp.alpha;
            targetDx += (wx / dist) * wave * 11;
            targetDy += (wy / dist) * wave * 11;
            rippleGlow = Math.max(rippleGlow, wave);
          }
        }

        // Subtle calm ambient breathing micro-motion so matrix feels living
        const idleOffset = Math.sin(ambientWavePhase + d.ox * 0.014 + d.oy * 0.014) * 0.6;

        // Spring physics towards target displacement
        d.vx = (d.vx + (targetDx - d.dx) * springK) * damping;
        d.vy = (d.vy + (targetDy - d.dy) * springK) * damping;
        d.dx += d.vx;
        d.dy += d.vy;

        const px = d.ox + d.dx;
        const py = d.oy + d.dy + idleOffset;

        const energy = Math.min(1, spotIntensity * 0.85 + rippleGlow * 0.9);
        const radius = 1.05 + energy * 1.75;
        const alpha = Math.min(0.86, baseAlpha + energy * 0.68);

        if (energy > 0.08) {
          ctx.fillStyle = isDark
            ? `rgba(${Math.round(129 + energy * 30)}, ${Math.round(140 + energy * 60)}, 250, ${alpha.toFixed(3)})`
            : `rgba(${Math.round(79 - energy * 15)}, ${Math.round(70 + energy * 30)}, ${Math.round(229)}, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(148, 163, 184, ${baseAlpha})`
            : `rgba(71, 85, 105, ${baseAlpha})`;
        }

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId !== null) return;
      if (reducedMotionQuery.matches) {
        drawStatic();
        return;
      }
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible) startLoop();
    };

    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (reducedMotionQuery.matches) drawStatic();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    buildGrid();
    startLoop();

    window.addEventListener("resize", buildGrid, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block pointer-events-none select-none"
    />
  );
};

export default InteractiveDotGrid;
