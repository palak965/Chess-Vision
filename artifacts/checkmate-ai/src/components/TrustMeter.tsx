import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck, AlertCircle } from "lucide-react";

export function TrustMeter({ score }: { score: number }) {
  const [display, setDisplay] = useState(0);
  const raf = useRef<number>(0);

  const color      = score <= 30 ? "#B91C1C" : score <= 60 ? "#B45309" : "#15803D";
  const bgLight    = score <= 30 ? "#FEF2F2" : score <= 60 ? "#FFFBEB" : "#F0FDF4";
  const borderCol  = score <= 30 ? "#FECACA" : score <= 60 ? "#FDE68A" : "#BBF7D0";
  const label      = score <= 30 ? "HIGH RISK — SCAM DETECTED" : score <= 60 ? "SUSPICIOUS — PROCEED WITH CAUTION" : "LIKELY SAFE";
  const Icon       = score <= 30 ? AlertTriangle : score <= 60 ? AlertCircle : ShieldCheck;

  useEffect(() => {
    const start = performance.now();
    const dur   = 1500;
    const run   = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(e * score));
      if (p < 1) raf.current = requestAnimationFrame(run);
    };
    const t = setTimeout(() => { raf.current = requestAnimationFrame(run); }, 500);
    return () => { clearTimeout(t); cancelAnimationFrame(raf.current); };
  }, [score]);

  const R  = 82;
  const C  = 2 * Math.PI * R;
  const pct = (display / 100) * C;

  return (
    <div className="flex flex-col items-center gap-7 py-4">

      {/* Gauge */}
      <div className="relative" style={{ width: 210, height: 210 }}>
        <svg width="210" height="210" style={{ transform: "rotate(-90deg)" }}>
          {/* Track */}
          <circle cx="105" cy="105" r={R} fill="none" stroke="#F1F5F9" strokeWidth="12" />
          {/* Progress */}
          <motion.circle
            cx="105" cy="105" r={R}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={C}
            initial={{ strokeDashoffset: C }}
            animate={{ strokeDashoffset: C - pct }}
            transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>

        {/* Center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
          <motion.span
            className="text-[52px] font-black tabular-nums leading-none tracking-[-0.03em]"
            style={{ color }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {display}
          </motion.span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
            Trust Score
          </span>
        </div>
      </div>

      {/* Status badge */}
      <motion.div
        className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl border font-semibold text-[13px]"
        style={{ background: bgLight, borderColor: borderCol, color }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <Icon className="w-4.5 h-4.5 shrink-0" />
        {label}
      </motion.div>
    </div>
  );
}
