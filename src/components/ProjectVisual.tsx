"use client";

import { motion } from "framer-motion";
import type { ProjectVisualKind } from "@/content/site";

/**
 * Minimal, project-specific diagrams: greys with a single signal accent.
 * `active` is true while the card is hovered / focused, and animates each one.
 */

const G = "#2c2c31";
const G2 = "#4c4c54";
const E = "#ff5a2c";
const C = "#eeeae2";
const spring = { type: "spring" as const, stiffness: 120, damping: 18 };

function Agents({ active, labels }: { active: boolean; labels?: string[] }) {
  const nodes = [
    [70, 60],
    [250, 50],
    [280, 160],
    [60, 170],
  ];
  return (
    <svg viewBox="0 0 340 220" className="h-full w-full">
      {nodes.map(([x, y], i) => (
        <motion.line
          key={i}
          x1={170}
          y1={110}
          x2={x}
          y2={y}
          stroke={i === 1 ? E : G2}
          strokeWidth={1.2}
          strokeDasharray="4 5"
          animate={{ strokeDashoffset: active ? -36 : 0 }}
          transition={{ duration: 1.2, ease: "linear", repeat: active ? Infinity : 0 }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={`n${i}`}>
          {i === 1 && (
            <motion.rect x={x - 30} y={y - 18} width={60} height={36} rx={18} fill="none" stroke={E} initial={false} animate={{ opacity: active ? 0.6 : 0 }} transition={{ duration: 0.4 }} />
          )}
          <rect x={x - 26} y={y - 14} width={52} height={28} rx={14} fill={i === 1 ? E : G} />
          <text x={x} y={y + 4} textAnchor="middle" fontSize={9} fontFamily="var(--font-mono)" fill={C} opacity={0.85}>
            {(labels ?? ["plan", "search", "verify", "write"])[i]}
          </text>
        </g>
      ))}
      <circle cx={170} cy={110} r={22} fill={C} />
      <motion.circle cx={170} cy={110} r={32} fill="none" stroke={C} strokeOpacity={0.4} animate={{ r: active ? 38 : 32 }} transition={spring} />
    </svg>
  );
}

function Rag({ active }: { active: boolean; labels?: string[] }) {
  const dots = Array.from({ length: 30 }, (_, i) => [200 + (i % 6) * 20, 45 + Math.floor(i / 6) * 30]);
  return (
    <svg viewBox="0 0 340 220" className="h-full w-full">
      {/* document */}
      <rect x={30} y={30} width={110} height={160} rx={8} fill={G} />
      {Array.from({ length: 7 }, (_, i) => (
        <motion.rect
          key={i}
          x={44}
          y={48 + i * 19}
          height={9}
          rx={4.5}
          fill={i === 3 ? E : G2}
          initial={false}
          animate={{ width: i === 3 && active ? 120 : [70, 82, 60, 76, 66, 80, 50][i], x: i === 3 && active ? 70 : 44 }}
          transition={spring}
        />
      ))}
      {/* vector index */}
      {dots.map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r={i === 15 ? 6 : 4} fill={i === 15 ? E : G2} animate={{ opacity: active && i !== 15 ? 0.45 : 1 }} />
      ))}
      <motion.circle cx={dots[15][0]} cy={dots[15][1]} fill="none" stroke={E} animate={{ r: active ? 16 : 10, opacity: active ? 1 : 0.5 }} transition={spring} />
      <text x={30} y={210} fontSize={9} fontFamily="var(--font-mono)" fill={C} opacity={0.5}>
        chunks
      </text>
      <text x={200} y={210} fontSize={9} fontFamily="var(--font-mono)" fill={C} opacity={0.5}>
        vector index
      </text>
    </svg>
  );
}

function Fraud({ active }: { active: boolean; labels?: string[] }) {
  // Deterministic pseudo-random cluster so SSR and client match.
  const rand = (n: number) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const pts = Array.from({ length: 52 }, (_, i) => {
    // Box-Muller-ish normal cluster, deterministic.
    const u = Math.max(rand(i) , 1e-3);
    const v = rand(i + 99);
    const r = Math.sqrt(-2 * Math.log(u)) * 0.55;
    // Rounded so server and browser render identical numbers (avoids hydration mismatches).
    return [Math.round((140 + Math.cos(2 * Math.PI * v) * r * 55) * 10) / 10, Math.round((118 + Math.sin(2 * Math.PI * v) * r * 34) * 10) / 10];
  });
  return (
    <svg viewBox="0 0 340 220" className="h-full w-full">
      <line x1={30} y1={195} x2={320} y2={195} stroke={G} />
      <line x1={30} y1={20} x2={30} y2={195} stroke={G} />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.4} fill={G2} />
      ))}
      <motion.path
        d="M 60 40 Q 140 10 230 60 Q 270 120 220 175 Q 140 205 70 170 Q 30 110 60 40 Z"
        fill="none"
        stroke={C}
        strokeOpacity={0.35}
        strokeDasharray="3 5"
        initial={false}
        animate={{ pathLength: active ? 1 : 0, opacity: active ? 1 : 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
      <circle cx={285} cy={45} r={6} fill={E} />
      <motion.circle cx={285} cy={45} fill="none" stroke={E} animate={{ r: active ? [8, 20] : 12, opacity: active ? [1, 0] : 0.6 }} transition={{ duration: 1.2, repeat: active ? Infinity : 0 }} />
      <text x={262} y={75} fontSize={9} fontFamily="var(--font-mono)" fill={C} opacity={0.6}>
        flagged
      </text>
    </svg>
  );
}

function Workflow({ active, labels }: { active: boolean; labels?: string[] }) {
  const steps = [40, 105, 170, 235, 300];
  return (
    <svg viewBox="0 0 340 220" className="h-full w-full">
      <line x1={40} y1={120} x2={300} y2={120} stroke={G} strokeWidth={2} />
      <motion.line
        x1={40}
        y1={120}
        y2={120}
        stroke={C}
        strokeWidth={2}
        initial={false}
        animate={{ x2: active ? 300 : 105 }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
      />
      {/* retry loop on step 3 */}
      <motion.path
        d="M 182 104 C 200 50, 140 50, 158 104"
        fill="none"
        stroke={E}
        strokeWidth={1.4}
        strokeDasharray="3 4"
        animate={{ strokeDashoffset: active ? -28 : 0 }}
        transition={{ duration: 1, ease: "linear", repeat: active ? Infinity : 0 }}
      />
      <text x={170} y={50} textAnchor="middle" fontSize={9} fontFamily="var(--font-mono)" fill={E}>
        retry
      </text>
      {steps.map((x, i) => (
        <g key={i}>
          <rect x={x - 18} y={102} width={36} height={36} rx={9} fill={i === 2 ? E : G} />
          <text x={x} y={160} textAnchor="middle" fontSize={9} fontFamily="var(--font-mono)" fill={C} opacity={0.55}>
            {(labels ?? ["parse", "plan", "call", "check", "done"])[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

const MONO = "var(--font-mono)";

function Migration({ active }: { active: boolean; labels?: string[] }) {
  const left = ["driver.findElement(", "  By.id(\"user\"))", "  .sendKeys(user);", "driver.findElement(", "  By.id(\"login\"))", "  .click();"];
  const right = ["Fill Text", "  id=user  ${USER}", "Click", "  id=login", "Get Title", "  ==  Home"];
  return (
    <svg viewBox="0 0 340 220" className="h-full w-full">
      <rect x={8} y={28} width={128} height={170} rx={10} fill={G} />
      <text x={18} y={46} fontSize={8} fontFamily={MONO} fill={C} opacity={0.5}>LoginTest.java</text>
      {left.map((l, i) => (
        <text key={i} x={18} y={68 + i * 19} fontSize={7.5} fontFamily={MONO} fill={C} opacity={0.75}>{l}</text>
      ))}
      <rect x={204} y={28} width={128} height={170} rx={10} fill={G} />
      <text x={214} y={46} fontSize={8} fontFamily={MONO} fill={E}>login.robot</text>
      {right.map((l, i) => (
        <motion.text
          key={i}
          x={214}
          y={68 + i * 19}
          fontSize={7.5}
          fontFamily={MONO}
          fill={C}
          initial={false}
          animate={{ opacity: active ? 0.85 : i < 2 ? 0.85 : 0.18 }}
          transition={{ delay: active ? i * 0.12 : 0, duration: 0.3 }}
        >
          {l}
        </motion.text>
      ))}
      <motion.line x1={140} y1={113} x2={200} y2={113} stroke={E} strokeWidth={1.4} strokeDasharray="4 4" animate={{ strokeDashoffset: active ? -32 : 0 }} transition={{ duration: 0.8, ease: "linear", repeat: active ? Infinity : 0 }} />
      <motion.circle cx={170} cy={113} fill={E} initial={false} animate={{ r: active ? 17 : 15 }} transition={spring} />
      <text x={170} y={116} textAnchor="middle" fontSize={8} fontFamily={MONO} fill={C}>agent</text>
    </svg>
  );
}

function TestGen({ active }: { active: boolean; labels?: string[] }) {
  const steps = ["1. Open login page", "2. Enter valid user", "3. Submit form", "4. Verify dashboard"];
  return (
    <svg viewBox="0 0 340 220" className="h-full w-full">
      <rect x={10} y={34} width={120} height={150} rx={10} fill={G} />
      <text x={22} y={54} fontSize={8} fontFamily={MONO} fill={C} opacity={0.5}>manual case</text>
      {steps.map((t, i) => (
        <text key={i} x={22} y={80 + i * 22} fontSize={7.5} fontFamily={MONO} fill={C} opacity={0.75}>{t}</text>
      ))}
      <path d="M134 109 H 160" stroke={G2} strokeWidth={1.4} />
      <rect x={160} y={94} width={42} height={30} rx={15} fill={E} />
      <text x={181} y={112} textAnchor="middle" fontSize={8} fontFamily={MONO} fill={C}>LLM</text>
      <path d="M206 109 H 222" stroke={G2} strokeWidth={1.4} />
      {steps.map((_, i) => (
        <motion.g key={i} initial={false} animate={{ opacity: active ? 1 : i === 0 ? 1 : 0.25, x: active ? 0 : i === 0 ? 0 : -6 }} transition={{ delay: active ? 0.15 + i * 0.14 : 0 }}>
          <rect x={226} y={50 + i * 30} width={104} height={22} rx={6} fill={G} />
          <circle cx={238} cy={61 + i * 30} r={5} fill={i === 3 ? E : G2} />
          <path d={`M235.5 ${61 + i * 30} l2 2 l3.5 -4`} stroke={C} strokeWidth={1.2} fill="none" />
          <rect x={250} y={58 + i * 30} width={[60, 48, 54, 66][i]} height={6} rx={3} fill={G2} />
        </motion.g>
      ))}
    </svg>
  );
}

function Vision({ active }: { active: boolean; labels?: string[] }) {
  return (
    <svg viewBox="0 0 340 220" className="h-full w-full">
      <line x1={0} y1={172} x2={230} y2={172} stroke={G} strokeWidth={2} />
      {/* car */}
      <path d="M40 150 L58 118 Q64 108 78 108 L146 108 Q158 108 166 118 L186 142 L196 146 Q202 148 202 156 L202 162 L40 162 Z" fill={G2} />
      <rect x={70} y={116} width={36} height={22} rx={3} fill={G} />
      <rect x={112} y={116} width={38} height={22} rx={3} fill={G} />
      <circle cx={78} cy={164} r={12} fill={G} stroke={G2} strokeWidth={3} />
      <circle cx={170} cy={164} r={12} fill={G} stroke={G2} strokeWidth={3} />
      {/* damage region */}
      <path d="M176 128 l6 6 l-4 4 l8 4" stroke={E} strokeWidth={1.4} fill="none" />
      {/* bounding boxes */}
      <rect x={30} y={98} width={180} height={82} fill="none" stroke={C} strokeOpacity={0.6} strokeDasharray="4 4" />
      <text x={30} y={92} fontSize={8} fontFamily={MONO} fill={C} opacity={0.7}>vehicle</text>
      <motion.rect x={164} y={118} width={34} height={32} fill="none" stroke={E} strokeWidth={1.5} animate={{ opacity: active ? [1, 0.4, 1] : 1 }} transition={{ duration: 1, repeat: active ? Infinity : 0 }} />
      <text x={164} y={113} fontSize={8} fontFamily={MONO} fill={E}>damage</text>
      {/* scan line */}
      <motion.line x1={30} x2={210} stroke={E} strokeOpacity={0.5} initial={false} animate={{ y1: active ? [98, 180, 98] : 98, y2: active ? [98, 180, 98] : 98, opacity: active ? 1 : 0 }} transition={{ duration: 2.2, repeat: active ? Infinity : 0, ease: "easeInOut" }} />
      {/* severity */}
      <text x={248} y={70} fontSize={8} fontFamily={MONO} fill={C} opacity={0.5}>severity (SVM)</text>
      {["minor", "moderate", "severe"].map((l, i) => (
        <g key={l}>
          <text x={248} y={96 + i * 30} fontSize={7.5} fontFamily={MONO} fill={C} opacity={0.6}>{l}</text>
          <rect x={248} y={101 + i * 30} width={80} height={6} rx={3} fill={G} />
          <motion.rect x={248} y={101 + i * 30} height={6} rx={3} fill={i === 1 ? E : G2} initial={false} animate={{ width: active ? [24, 62, 34][i] : [16, 30, 20][i] }} transition={spring} />
        </g>
      ))}
    </svg>
  );
}

function Web({ active }: { active: boolean; labels?: string[] }) {
  return (
    <svg viewBox="0 0 340 220" className="h-full w-full">
      <rect x={20} y={18} width={300} height={186} rx={10} fill={G} />
      <circle cx={34} cy={31} r={3} fill={G2} />
      <circle cx={44} cy={31} r={3} fill={G2} />
      <circle cx={54} cy={31} r={3} fill={G2} />
      <rect x={70} y={26} width={150} height={10} rx={5} fill={G2} opacity={0.6} />
      <rect x={34} y={52} width={120} height={12} rx={4} fill={C} opacity={0.8} />
      <rect x={34} y={70} width={80} height={7} rx={3} fill={G2} />
      {/* cart */}
      <rect x={278} y={50} width={28} height={20} rx={6} fill={G2} />
      <motion.circle cx={304} cy={50} fill={E} initial={false} animate={{ r: active ? 7 : 0 }} transition={spring} />
      <motion.text x={304} y={53} textAnchor="middle" fontSize={8} fontFamily={MONO} fill={C} initial={false} animate={{ opacity: active ? 1 : 0 }}>1</motion.text>
      {[0, 1, 2].map((i) => (
        <motion.g key={i} initial={false} animate={{ y: active && i === 1 ? -8 : 0 }} transition={spring}>
          <rect x={34 + i * 94} y={96} width={84} height={92} rx={8} fill={i === 1 ? E : G2} opacity={i === 1 ? 1 : 0.7} />
          <rect x={42 + i * 94} y={104} width={68} height={40} rx={5} fill={i === 1 ? "#ff8a66" : G} />
          <rect x={42 + i * 94} y={152} width={52} height={6} rx={3} fill={C} opacity={0.75} />
          <rect x={42 + i * 94} y={164} width={34} height={5} rx={2.5} fill={C} opacity={0.4} />
          <text x={42 + i * 94} y={182} fontSize={7} fontFamily={MONO} fill={C} opacity={0.7}>★★★★☆</text>
        </motion.g>
      ))}
    </svg>
  );
}

export function ProjectVisual({ kind, active, labels }: { kind: ProjectVisualKind; active: boolean; labels?: string[] }) {
  const V = { agents: Agents, rag: Rag, fraud: Fraud, workflow: Workflow, migration: Migration, testgen: TestGen, vision: Vision, web: Web }[kind];
  return (
    <div className="h-full w-full" aria-hidden>
      <V active={active} labels={labels} />
    </div>
  );
}
