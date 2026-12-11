import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Edge3D {
  a: number;
  b: number;
  layer: 'knot' | 'core' | 'ring';
}

export interface Hero3DModelHandle {
  resetView: () => void;
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function buildZynora3DScene(): { vertices: Vec3[]; edges: Edge3D[]; nodes: number[] } {
  const vertices: Vec3[] = [];
  const edges: Edge3D[] = [];
  const nodes: number[] = [];

  const curveSegments = 96;
  const tubeSides = 8;
  const tubeRadius = 0.145;
  const rot45 = Math.PI / 4;
  const cos45 = Math.cos(rot45);
  const sin45 = Math.sin(rot45);

  const spinePoint = (t: number): Vec3 => {
    const rawX = Math.cos(t) + 0.44 * Math.cos(3 * t);
    const rawY = Math.sin(t) - 0.44 * Math.sin(3 * t);
    const x = (rawX * cos45 - rawY * sin45) * 0.82;
    const y = (rawX * sin45 + rawY * cos45) * 0.82;
    const z = 0.36 * Math.sin(2 * t);
    return { x, y, z };
  };

  const knotStartIdx = vertices.length;
  for (let i = 0; i < curveSegments; i++) {
    const t = (i / curveSegments) * Math.PI * 2;
    const dt = 0.002;
    const p = spinePoint(t);
    const pNext = spinePoint(t + dt);
    const tangent = normalize({
      x: pNext.x - p.x,
      y: pNext.y - p.y,
      z: pNext.z - p.z,
    });
    const upHint: Vec3 = Math.abs(tangent.z) < 0.9 ? { x: 0, y: 0, z: 1 } : { x: 1, y: 0, z: 0 };
    const binormal = normalize(cross(tangent, upHint));
    const normal = normalize(cross(binormal, tangent));

    for (let j = 0; j < tubeSides; j++) {
      const phi = (j / tubeSides) * Math.PI * 2;
      const cp = Math.cos(phi) * tubeRadius;
      const sp = Math.sin(phi) * tubeRadius;
      vertices.push({
        x: p.x + normal.x * cp + binormal.x * sp,
        y: p.y + normal.y * cp + binormal.y * sp,
        z: p.z + normal.z * cp + binormal.z * sp,
      });
    }
  }

  for (let i = 0; i < curveSegments; i++) {
    const nextI = (i + 1) % curveSegments;
    const baseA = knotStartIdx + i * tubeSides;
    const baseB = knotStartIdx + nextI * tubeSides;

    for (let j = 0; j < tubeSides; j++) {
      const nextJ = (j + 1) % tubeSides;
      if (j % 2 === 0) {
        edges.push({ a: baseA + j, b: baseB + j, layer: 'knot' });
      }
      if (i % 3 === 0) {
        edges.push({ a: baseA + j, b: baseA + nextJ, layer: 'knot' });
      }
    }
  }

  const phi = (1 + Math.sqrt(5)) / 2;
  const coreScale = 0.24;
  const rawIco: [number, number, number][] = [
    [-1, phi, 0],
    [1, phi, 0],
    [-1, -phi, 0],
    [1, -phi, 0],
    [0, -1, phi],
    [0, 1, phi],
    [0, -1, -phi],
    [0, 1, -phi],
    [phi, 0, -1],
    [phi, 0, 1],
    [-phi, 0, -1],
    [-phi, 0, 1],
  ];

  const icoStartIdx = vertices.length;
  for (const [vx, vy, vz] of rawIco) {
    const n = normalize({ x: vx, y: vy, z: vz });
    const vIdx = vertices.length;
    vertices.push({ x: n.x * coreScale, y: n.y * coreScale, z: n.z * coreScale });
    nodes.push(vIdx);
  }

  const icoFaces: [number, number, number][] = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];

  const seenCoreEdges = new Set<string>();
  for (const [f0, f1, f2] of icoFaces) {
    const pairs: [number, number][] = [
      [f0, f1],
      [f1, f2],
      [f2, f0],
    ];
    for (const [p1, p2] of pairs) {
      const a = Math.min(p1, p2);
      const b = Math.max(p1, p2);
      const key = `${a}-${b}`;
      if (!seenCoreEdges.has(key)) {
        seenCoreEdges.add(key);
        edges.push({ a: icoStartIdx + a, b: icoStartIdx + b, layer: 'core' });
      }
    }
  }

  const addTiltedRing = (radius: number, tiltX: number, tiltY: number, segs: number) => {
    const start = vertices.length;
    const cx = Math.cos(tiltX);
    const sx = Math.sin(tiltX);
    const cy = Math.cos(tiltY);
    const sy = Math.sin(tiltY);

    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const px = Math.cos(a) * radius;
      const py = Math.sin(a) * radius;
      const pz = 0;
      const y1 = py * cx - pz * sx;
      const z1 = py * sx + pz * cx;
      const x2 = px * cy + z1 * sy;
      const z2 = -px * sy + z1 * cy;
      const vIdx = vertices.length;
      vertices.push({ x: x2, y: y1, z: z2 });
      if (i % 12 === 0) nodes.push(vIdx);
    }

    for (let i = 0; i < segs; i++) {
      edges.push({
        a: start + i,
        b: start + ((i + 1) % segs),
        layer: 'ring',
      });
    }
  };

  addTiltedRing(1.48, 1.05, 0.35, 48);
  addTiltedRing(1.58, -0.85, 0.72, 48);

  return { vertices, edges, nodes };
}

export const Hero3DModel = forwardRef<Hero3DModelHandle>(function Hero3DModel(_, ref) {
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ReturnType<typeof buildZynora3DScene> | null>(null);

  const rotationRef = useRef({
    rx: 0.38,
    ry: -0.45,
    vx: 0,
    vy: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    hoverX: 0,
    hoverY: 0,
  });

  const [isDragging, setIsDragging] = useState(false);

  useImperativeHandle(ref, () => ({
    resetView: () => {
      rotationRef.current.rx = 0.38;
      rotationRef.current.ry = -0.45;
      rotationRef.current.vx = 0;
      rotationRef.current.vy = 0;
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!sceneRef.current) {
      sceneRef.current = buildZynora3DScene();
    }
    const { vertices, edges, nodes } = sceneRef.current;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const projected: { sx: number; sy: number; z: number }[] = new Array(vertices.length);

    const renderFrame = (time: number) => {
      const rot = rotationRef.current;

      if (!rot.dragging) {
        if (!prefersReducedMotion) {
          rot.ry += 0.0055 + rot.vy;
          rot.rx += rot.vx;
          rot.vx *= 0.94;
          rot.vy *= 0.94;
        } else {
          rot.rx += rot.vx;
          rot.ry += rot.vy;
          rot.vx *= 0.9;
          rot.vy *= 0.9;
        }
      }

      const targetRx = rot.rx + rot.hoverY * 0.16;
      const targetRy = rot.ry + rot.hoverX * 0.16;

      const cosX = Math.cos(targetRx);
      const sinX = Math.sin(targetRx);
      const cosY = Math.cos(targetRy);
      const sinY = Math.sin(targetRy);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseScale = Math.min(width, height) * 0.34;
      const pulse = prefersReducedMotion ? 1 : 1 + Math.sin(time * 0.002) * 0.04;

      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseScale * 1.45 * pulse);
      grad.addColorStop(0, isLight ? 'rgba(5, 150, 105, 0.14)' : 'rgba(57, 255, 136, 0.14)');
      grad.addColorStop(0.55, isLight ? 'rgba(21, 128, 61, 0.05)' : 'rgba(34, 197, 94, 0.04)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const fov = 3.8;
      for (let i = 0; i < vertices.length; i++) {
        const v = vertices[i];
        const x1 = v.x * cosY + v.z * sinY;
        const z1 = -v.x * sinY + v.z * cosY;
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = v.y * sinX + z1 * cosX;

        const perspective = fov / (fov + z2 + 1.6);
        projected[i] = {
          sx: cx + x1 * baseScale * perspective * 1.35,
          sy: cy + y2 * baseScale * perspective * 1.35,
          z: z2,
        };
      }

      const sortedEdges = edges
        .map((edge) => ({
          edge,
          midZ: (projected[edge.a].z + projected[edge.b].z) * 0.5,
        }))
        .sort((m1, m2) => m2.midZ - m1.midZ);

      ctx.lineCap = 'round';
      for (let i = 0; i < sortedEdges.length; i++) {
        const { edge, midZ } = sortedEdges[i];
        const pa = projected[edge.a];
        const pb = projected[edge.b];
        const depth = Math.max(0, Math.min(1, (1.4 - midZ) / 2.8));

        if (edge.layer === 'ring') {
          ctx.strokeStyle = isLight
            ? `rgba(21, 128, 61, ${(0.18 + depth * 0.35).toFixed(3)})`
            : `rgba(36, 92, 66, ${(0.22 + depth * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.8 + depth * 0.6;
        } else if (edge.layer === 'core') {
          ctx.strokeStyle = isLight
            ? `rgba(4, 120, 87, ${(0.45 + depth * 0.55).toFixed(3)})`
            : `rgba(57, 255, 136, ${(0.35 + depth * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1.0 + depth * 0.9;
        } else {
          if (isLight) {
            ctx.strokeStyle = `rgba(5, 150, 105, ${(0.28 + depth * 0.68).toFixed(3)})`;
          } else {
            const r = Math.round(34 + depth * 23);
            const g = Math.round(150 + depth * 105);
            const b = Math.round(74 + depth * 62);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(0.22 + depth * 0.72).toFixed(3)})`;
          }
          ctx.lineWidth = 0.75 + depth * 1.15;
        }

        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }

      for (let i = 0; i < nodes.length; i++) {
        const p = projected[nodes[i]];
        const depth = Math.max(0, Math.min(1, (1.4 - p.z) / 2.8));
        ctx.fillStyle = isLight
          ? `rgba(4, 120, 87, ${(0.4 + depth * 0.6).toFixed(3)})`
          : `rgba(57, 255, 136, ${(0.3 + depth * 0.7).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 1.4 + depth * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = window.requestAnimationFrame(renderFrame);
    };

    animId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, [isLight, prefersReducedMotion]);

  return (
    <div className="relative h-[340px] w-full bg-[var(--zynora-inset)] sm:h-[380px]">
      <div
        aria-hidden="true"
        className="zynora-grid-bg pointer-events-none absolute inset-0 opacity-35"
      />
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          rotationRef.current.dragging = true;
          rotationRef.current.lastX = e.clientX;
          rotationRef.current.lastY = e.clientY;
          setIsDragging(true);
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          rotationRef.current.hoverX = nx;
          rotationRef.current.hoverY = ny;

          if (rotationRef.current.dragging) {
            const dx = e.clientX - rotationRef.current.lastX;
            const dy = e.clientY - rotationRef.current.lastY;
            rotationRef.current.ry += dx * 0.008;
            rotationRef.current.rx += dy * 0.008;
            rotationRef.current.vy = dx * 0.0025;
            rotationRef.current.vx = dy * 0.0025;
            rotationRef.current.lastX = e.clientX;
            rotationRef.current.lastY = e.clientY;
          }
        }}
        onPointerUp={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
          rotationRef.current.dragging = false;
          setIsDragging(false);
        }}
        onPointerCancel={() => {
          rotationRef.current.dragging = false;
          setIsDragging(false);
        }}
        onPointerLeave={() => {
          rotationRef.current.hoverX = 0;
          rotationRef.current.hoverY = 0;
        }}
        aria-label="Interactive 3D ZYNORA core wireframe model. Drag to rotate."
        className={`relative z-10 h-full w-full touch-none select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      />

      <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between font-mono text-[10px] text-[var(--zynora-text-muted)]">
        <span>model: zynora_quad_knot.obj</span>
        <span className="text-[var(--zynora-neon)]">[ drag to rotate ]</span>
      </div>
    </div>
  );
});
