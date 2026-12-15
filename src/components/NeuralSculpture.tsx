import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

type Vec3 = { x: number; y: number; z: number };

/**
 * Interactive 3D Computational Manifold rendered on high-DPI Canvas.
 * Projects a Fibonacci geodesic neural lattice, inner geometric core,
 * and orbital signal rings with depth-based atmospheric lighting.
 */
export default function NeuralSculpture() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Generate Fibonacci sphere lattice (44 nodes)
    const count = 44;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const outerNodes: Vec3[] = [];
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      outerNodes.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      });
    }

    // Inner octahedral core vertices
    const innerCore: Vec3[] = [
      { x: 0.48, y: 0, z: 0 },
      { x: -0.48, y: 0, z: 0 },
      { x: 0, y: 0.48, z: 0 },
      { x: 0, y: -0.48, z: 0 },
      { x: 0, y: 0, z: 0.48 },
      { x: 0, y: 0, z: -0.48 },
    ];
    const coreEdges: [number, number][] = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    let width = 0;
    let height = 0;
    let rafId = 0;
    let angleY = 0.4;
    let angleX = 0.28;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const rotatePoint = (p: Vec3, rx: number, ry: number): Vec3 => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    };

    const project = (p: Vec3, scale: number, cx: number, cy: number) => {
      const fov = 3.2;
      const depth = fov / (fov - p.z);
      return {
        sx: cx + p.x * scale * depth,
        sy: cy + p.y * scale * depth,
        depth,
        z: p.z,
      };
    };

    const render = (timeMs: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.34;

      // Smooth pointer tilt lerp
      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.06;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.06;

      if (!reduceMotion) {
        angleY += 0.0032;
        angleX = 0.28 + Math.sin(timeMs * 0.00045) * 0.12 + pointerRef.current.y * 0.35;
      }

      const effectiveY = angleY + pointerRef.current.x * 0.45;
      const effectiveX = angleX;

      // Atmospheric depth halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.45);
      halo.addColorStop(0, 'rgba(180, 197, 186, 0.14)');
      halo.addColorStop(0.45, 'rgba(137, 156, 145, 0.05)');
      halo.addColorStop(1, 'rgba(14, 18, 15, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Subtle orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.35 + pointerRef.current.x * 0.15);
      ctx.scale(1, 0.34);
      ctx.strokeStyle = 'rgba(180, 197, 186, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.32, 0, Math.PI * 2);
      ctx.stroke();

      // Orbital pulse node
      const orbAngle = reduceMotion ? 0.8 : timeMs * 0.0011;
      ctx.fillStyle = '#E5EBE7';
      ctx.beginPath();
      ctx.arc(Math.cos(orbAngle) * radius * 1.32, Math.sin(orbAngle) * radius * 1.32, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Project outer neural lattice
      const projectedOuter = outerNodes.map((n) => {
        const r = rotatePoint(n, effectiveX, effectiveY);
        return project(r, radius, cx, cy);
      });

      // Draw geodesic neural edges
      for (let i = 0; i < projectedOuter.length; i++) {
        for (let j = i + 1; j < projectedOuter.length; j++) {
          const a = outerNodes[i];
          const b = outerNodes[j];
          const dist3D = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
          if (dist3D < 0.72) {
            const pa = projectedOuter[i];
            const pb = projectedOuter[j];
            const avgZ = (pa.z + pb.z) * 0.5;
            const alpha = Math.max(0.05, Math.min(0.42, (avgZ + 1) * 0.21));
            ctx.strokeStyle = `rgba(180, 197, 186, ${alpha.toFixed(3)})`;
            ctx.lineWidth = avgZ > 0.2 ? 1.1 : 0.65;
            ctx.beginPath();
            ctx.moveTo(pa.sx, pa.sy);
            ctx.lineTo(pb.sx, pb.sy);
            ctx.stroke();
          }
        }
      }

      // Project & draw inner octahedral core
      const projectedCore = innerCore.map((v) => {
        const r = rotatePoint(v, -effectiveX * 0.8, -effectiveY * 1.35);
        return project(r, radius, cx, cy);
      });

      ctx.strokeStyle = 'rgba(229, 235, 231, 0.35)';
      ctx.lineWidth = 1;
      for (const [i, j] of coreEdges) {
        ctx.beginPath();
        ctx.moveTo(projectedCore[i].sx, projectedCore[i].sy);
        ctx.lineTo(projectedCore[j].sx, projectedCore[j].sy);
        ctx.stroke();
      }

      // Draw sorted outer nodes by Z-depth
      const sortedNodes = [...projectedOuter].sort((a, b) => a.z - b.z);
      for (const node of sortedNodes) {
        const isFront = node.z > 0.15;
        const size = isFront ? 2.8 * node.depth : 1.7 * node.depth;
        const alpha = Math.max(0.22, Math.min(0.95, (node.z + 1.1) * 0.48));
        ctx.fillStyle = isFront
          ? `rgba(229, 235, 231, ${alpha.toFixed(3)})`
          : `rgba(137, 156, 145, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      pointerRef.current.targetX = 0;
      pointerRef.current.targetY = 0;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', handlePointerLeave);

    if (reduceMotion) {
      render(0);
    } else {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reduceMotion]);

  return (
    <div className="relative flex h-[340px] w-full items-center justify-center overflow-hidden rounded-lg border border-line/80 bg-surface/60 sm:h-[420px] lg:h-[500px]">
      {/* Atmospheric Radial Studio Lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 55% 45%, rgba(180, 197, 186, 0.14) 0%, rgba(27, 36, 30, 0.45) 45%, rgba(14, 18, 15, 0.9) 85%)',
        }}
        aria-hidden="true"
      />

      {/* Corner Optical Framing Reticles */}
      <div className="pointer-events-none absolute inset-4" aria-hidden="true">
        <span className="absolute top-0 left-0 h-3 w-3 border-t border-l border-accent/60" />
        <span className="absolute top-0 right-0 h-3 w-3 border-t border-r border-accent/60" />
        <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-accent/60" />
        <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent/60" />
      </div>

      {/* Top Studio Telemetry */}
      <div className="pointer-events-none absolute top-6 left-7 right-7 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-fg-muted">
        <span>NEURAL_MANIFOLD // 01</span>
        <span className="text-accent">44 NODES · 3D PROJECTION</span>
      </div>

      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D neural network computational lattice"
        className="relative z-10 h-full w-full"
      />

      {/* Bottom Studio Telemetry */}
      <div className="pointer-events-none absolute bottom-6 left-7 right-7 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-fg-muted">
        <span>DEPTH-ILLUMINATED GEOMETRY</span>
        <span className="text-accent-secondary">MOVE POINTER TO TILT</span>
      </div>
    </div>
  );
}
