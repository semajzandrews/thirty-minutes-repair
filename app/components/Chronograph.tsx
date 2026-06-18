"use client";

import { useEffect, useRef, useState } from "react";

const STAGES = [
  { at: 0, en: "Diagnose", es: "Diagnóstico" },
  { at: 4, en: "Open", es: "Apertura" },
  { at: 11, en: "Replace", es: "Reemplazo" },
  { at: 21, en: "Test", es: "Pruebas" },
  { at: 27, en: "Done", es: "Listo" },
];

const CYCLE = 21000; // ms to run the full 30:00
const HOLD = 2400; // ms held on DONE
const R = 132;
const C = 2 * Math.PI * R;

const r = (n: number) => n.toFixed(3);

function activeStage(min: number) {
  let i = 0;
  for (let s = 0; s < STAGES.length; s++) if (min >= STAGES[s].at) i = s;
  return i;
}

export default function Chronograph() {
  const [p, setP] = useState(0); // 0..1 progress
  const [done, setDone] = useState(false);
  const start = useRef<number | null>(null);
  const raf = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setP(1);
      setDone(true);
      return;
    }
    const tick = (t: number) => {
      if (start.current === null) start.current = t;
      const e = t - start.current;
      const total = CYCLE + HOLD;
      const cur = e % total;
      if (cur <= CYCLE) {
        setP(cur / CYCLE);
        setDone(false);
      } else {
        setP(1);
        setDone(true);
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const serviceMin = p * 30;
  const mm = Math.floor(serviceMin);
  const ss = Math.floor((serviceMin - mm) * 60);
  const digits = `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  const ai = activeStage(serviceMin);

  return (
    <div className="chrono" aria-hidden="true">
      <div className="chrono-dial">
        <svg viewBox="0 0 320 320" className="chrono-svg">
          {Array.from({ length: 60 }).map((_, i) => {
            const a = (i / 60) * 2 * Math.PI - Math.PI / 2;
            const major = i % 5 === 0;
            const r1 = major ? 142 : 148;
            const r2 = 154;
            return (
              <line
                key={i}
                x1={r(160 + Math.cos(a) * r1)}
                y1={r(160 + Math.sin(a) * r1)}
                x2={r(160 + Math.cos(a) * r2)}
                y2={r(160 + Math.sin(a) * r2)}
                stroke={major ? "var(--text-2)" : "var(--line)"}
                strokeWidth={major ? 1.6 : 1}
              />
            );
          })}
          <circle cx="160" cy="160" r={R} fill="none" stroke="var(--bg-3)" strokeWidth="3" />
          <circle
            cx="160"
            cy="160"
            r={R}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={r(C)}
            strokeDashoffset={r(C * (1 - p))}
            transform="rotate(-90 160 160)"
          />
          <line
            x1="160"
            y1="160"
            x2={r(160 + Math.cos(p * 2 * Math.PI - Math.PI / 2) * (R - 6))}
            y2={r(160 + Math.sin(p * 2 * Math.PI - Math.PI / 2) * (R - 6))}
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="160" cy="160" r="4" fill="var(--accent)" />
        </svg>
        <div className="chrono-read">
          <div className="chrono-digits mono" suppressHydrationWarning>
            {done ? "30:00" : digits}
          </div>
          <div className="chrono-cap mono">
            {done ? "Done · Listo" : "Elapsed · Transcurrido"}
          </div>
        </div>
      </div>

      <div className="chrono-stages">
        {STAGES.map((s, i) => (
          <div key={s.en} className={`cstage${i === ai ? " on" : ""}${i < ai || done ? " past" : ""}`}>
            <span className="cstage-dot" />
            <span className="cstage-en">{s.en}</span>
            <span className="cstage-es">{s.es}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
