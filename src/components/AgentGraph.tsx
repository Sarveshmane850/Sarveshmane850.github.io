"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

/**
 * Hero visual: a slowly turning multi-agent graph.
 * An orchestrator (dark core) dispatches pulses to worker agents,
 * which in turn reach out to their tools.
 */

const CREAM = new THREE.Color("#eeeae2");
const INK = new THREE.Color("#101012");
const EMBER_LIGHT = new THREE.Color("#ff5a2c");
const SIGNAL = new THREE.Color("#ff7a52");

type Layout = {
  workers: THREE.Vector3[];
  tools: { pos: THREE.Vector3; parent: number }[];
};

function useLayout(): Layout {
  return useMemo(() => {
    const workers: THREE.Vector3[] = [];
    const tools: Layout["tools"] = [];
    const n = 5;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.3;
      const p = new THREE.Vector3(Math.cos(a) * 1.75, Math.sin(i * 1.7) * 0.55, Math.sin(a) * 1.75);
      workers.push(p);
      const dir = p.clone().normalize();
      for (let k = 0; k < 2; k++) {
        const off = new THREE.Vector3((k ? 1 : -1) * 0.35, k ? 0.35 : -0.3, (k ? -1 : 1) * 0.2);
        tools.push({ pos: p.clone().add(dir.clone().multiplyScalar(0.7)).add(off), parent: i });
      }
    }
    return { workers, tools };
  }, []);
}

function Edges({ layout }: { layout: Layout }) {
  const geom = useMemo(() => {
    const pts: number[] = [];
    const o = new THREE.Vector3();
    layout.workers.forEach((w, i) => {
      pts.push(o.x, o.y, o.z, w.x, w.y, w.z);
      const next = layout.workers[(i + 1) % layout.workers.length];
      pts.push(w.x, w.y, w.z, next.x, next.y, next.z);
    });
    layout.tools.forEach((t) => {
      const w = layout.workers[t.parent];
      pts.push(w.x, w.y, w.z, t.pos.x, t.pos.y, t.pos.z);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [layout]);
  return (
    <lineSegments geometry={geom}>
      <lineBasicMaterial color={CREAM} transparent opacity={0.28} />
    </lineSegments>
  );
}

function Graph({ animate }: { animate: boolean }) {
  const layout = useLayout();
  const group = useRef<THREE.Group>(null);
  const workerMats = useRef<THREE.MeshStandardMaterial[]>([]);
  const pulses = useRef<THREE.Mesh[]>([]);
  const toolPulses = useRef<THREE.Mesh[]>([]);
  const ring = useRef<THREE.Mesh>(null);
  const t0 = useRef(0);

  useFrame((state, delta) => {
    if (!animate) return;
    t0.current += delta;
    const t = t0.current;
    const g = group.current;
    if (g) {
      g.rotation.y += delta * 0.12;
      // Gentle pointer parallax.
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.25 + state.pointer.y * -0.18, 0.04);
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, state.pointer.x * -0.08, 0.04);
    }
    if (ring.current) ring.current.rotation.z = t * 0.6;

    const n = layout.workers.length;
    // The orchestrator dispatches to one worker at a time, in sequence.
    const cycle = 1.4; // seconds per worker
    const active = Math.floor(t / cycle) % n;
    const local = (t % cycle) / cycle;

    layout.workers.forEach((w, i) => {
      const p = pulses.current[i];
      const mat = workerMats.current[i];
      if (!p || !mat) return;
      if (i === active && local < 0.55) {
        const k = local / 0.55;
        const e = 1 - Math.pow(1 - k, 2);
        p.visible = true;
        p.position.set(w.x * e, w.y * e, w.z * e);
      } else p.visible = false;

      // Worker glows warm on arrival, then cools.
      const since = i === active ? Math.max(0, local - 0.5) : 1;
      const glow = i === active && local >= 0.5 ? Math.max(0, 1 - since * 1.6) : 0;
      mat.emissive.copy(EMBER_LIGHT);
      mat.emissiveIntensity = glow * 0.75;
    });

    // After a worker is hit, it reaches out to its tools.
    layout.tools.forEach((tool, j) => {
      const m = toolPulses.current[j];
      if (!m) return;
      if (tool.parent === active && local >= 0.55) {
        const k = (local - 0.55) / 0.45;
        const w = layout.workers[tool.parent];
        m.visible = true;
        m.position.lerpVectors(w, tool.pos, k);
      } else m.visible = false;
    });
  });

  return (
    <group ref={group} rotation={[0.25, 0, 0]} scale={0.74}>
      <Edges layout={layout} />

      {/* Orchestrator */}
      <mesh>
        <sphereGeometry args={[0.34, 48, 48]} />
        <meshStandardMaterial color={INK} roughness={0.35} metalness={0.1} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[0.58, 0.008, 8, 96]} />
        <meshBasicMaterial color={CREAM} transparent opacity={0.8} />
      </mesh>

      {/* Workers */}
      {layout.workers.map((w, i) => (
        <mesh key={`w${i}`} position={w}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial
            ref={(m) => {
              if (m) workerMats.current[i] = m;
            }}
            color={CREAM}
            roughness={0.55}
          />
        </mesh>
      ))}

      {/* Tools */}
      {layout.tools.map((t, i) => (
        <mesh key={`t${i}`} position={t.pos}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color={CREAM} roughness={0.7} transparent opacity={0.85} />
        </mesh>
      ))}

      {/* Pulses */}
      {layout.workers.map((_, i) => (
        <mesh
          key={`p${i}`}
          visible={false}
          ref={(m) => {
            if (m) pulses.current[i] = m;
          }}
        >
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color={SIGNAL} />
        </mesh>
      ))}
      {layout.tools.map((_, i) => (
        <mesh
          key={`tp${i}`}
          visible={false}
          ref={(m) => {
            if (m) toolPulses.current[i] = m;
          }}
        >
          <sphereGeometry args={[0.034, 12, 12]} />
          <meshBasicMaterial color={SIGNAL} />
        </mesh>
      ))}
    </group>
  );
}

/** Static SVG used if WebGL is unavailable. */
function StaticGraph() {
  const pts = Array.from({ length: 5 }, (_, i) => {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    return [200 + Math.cos(a) * 130, 200 + Math.sin(a) * 110];
  });
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      {pts.map(([x, y], i) => (
        <g key={i} stroke="#eeeae2" strokeOpacity={0.35}>
          <line x1={200} y1={200} x2={x} y2={y} />
          <line x1={x} y1={y} x2={pts[(i + 1) % 5][0]} y2={pts[(i + 1) % 5][1]} />
        </g>
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={11} fill="#eeeae2" />
      ))}
      <circle cx={200} cy={200} r={24} fill="#101012" />
      <circle cx={200} cy={200} r={40} fill="none" stroke="#eeeae2" strokeOpacity={0.8} />
    </svg>
  );
}

class GLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <StaticGraph /> : this.props.children;
  }
}

export default function AgentGraph() {
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [reduce, setReduce] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      {webgl ? (
        <GLBoundary>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0.4, 6.6], fov: 40 }}
            frameloop={inView && !reduce ? "always" : "demand"}
            gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
            aria-hidden
          >
            <ambientLight intensity={0.85} />
            <directionalLight position={[-3, 4, 5]} intensity={1.6} color="#fff4ea" />
            <directionalLight position={[4, -2, -3]} intensity={0.4} color="#8fa0ff" />
            <Graph animate={!reduce} />
          </Canvas>
        </GLBoundary>
      ) : (
        <StaticGraph />
      )}
    </div>
  );
}
