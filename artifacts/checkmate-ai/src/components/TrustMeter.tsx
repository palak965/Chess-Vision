import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck, AlertCircle } from "lucide-react";

export function TrustMeter({ score }: { score: number }) {
  const [displayScore, setDisplayScore] = useState(0);
  const [ring, setRing] = useState(0);
  const rafRef = useRef<number>(0);

  const getColor = (s: number) => {
    if (s <= 30) return "#ff2d55";
    if (s <= 60) return "#ffb800";
    return "#00ff88";
  };

  const getLabel = (s: number) => {
    if (s <= 30) return "HIGH RISK — SCAM DETECTED";
    if (s <= 60) return "SUSPICIOUS";
    return "LIKELY SAFE";
  };

  const getIcon = (s: number) => {
    if (s <= 30) return <AlertTriangle className="w-5 h-5" />;
    if (s <= 60) return <AlertCircle className="w-5 h-5" />;
    return <ShieldCheck className="w-5 h-5" />;
  };

  const getBg = (s: number) => {
    if (s <= 30) return "rgba(255,45,85,0.08)";
    if (s <= 60) return "rgba(255,184,0,0.08)";
    return "rgba(0,255,136,0.08)";
  };

  useEffect(() => {
    const duration = 1600;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(eased * score));
      setRing(eased * score);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    const delay = setTimeout(() => {
      rafRef.current = requestAnimationFrame(animate);
    }, 600);

    return () => {
      clearTimeout(delay);
      cancelAnimationFrame(rafRef.current);
    };
  }, [score]);

  const color = getColor(score);
  const R = 88;
  const circumference = 2 * Math.PI * R;
  const strokeDash = (ring / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center py-6 gap-8">
      {/* Gauge */}
      <div className="relative" style={{ width: 220, height: 220 }}>
        {/* Outer ambient glow */}
        <div
          className="absolute inset-0 rounded-full transition-all duration-1000"
          style={{ boxShadow: `0 0 60px 12px ${color}18` }}
        />

        {/* SVG rings */}
        <svg width="220" height="220" style={{ transform: "rotate(-90deg)" }}>
          {/* Dashed track */}
          <circle cx="110" cy="110" r={R} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="14" />
          {/* Tick marks */}
          {Array.from({ length: 20 }).map((_, i) => {
            const angle = (i / 20) * 2 * Math.PI;
            const x1 = 110 + (R - 10) * Math.cos(angle);
            const y1 = 110 + (R - 10) * Math.sin(angle);
            const x2 = 110 + (R + 2) * Math.cos(angle);
            const y2 = 110 + (R + 2) * Math.sin(angle);
            return (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
            );
          })}
          {/* Progress arc */}
          <motion.circle
            cx="110" cy="110" r={R}
            fill="none"
            stroke={color}
            strokeWidth="13"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - strokeDash }}
            transition={{ duration: 1.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ filter: `drop-shadow(0 0 10px ${color}cc)` }}
          />
          {/* Second thin accent ring */}
          <motion.circle
            cx="110" cy="110" r={R - 20}
            fill="none"
            stroke={color}
            strokeWidth="1"
            strokeLinecap="round"
            strokeDasharray={circumference - 100}
            strokeOpacity={0.25}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - strokeDash * 0.85 }}
            transition={{ duration: 1.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>

        {/* Center number */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
          <motion.span
            className="text-[56px] font-black tabular-nums leading-none"
            style={{ color, textShadow: `0 0 30px ${color}80` }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {displayScore}
          </motion.span>
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>
            Trust Score
          </span>
        </div>
      </div>

      {/* Status badge */}
      <motion.div
        className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border font-bold text-sm tracking-wide"
        style={{
          background: getBg(score),
          borderColor: `${color}35`,
          color,
        }}
        initial={{ opacity: 0, y: 12, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.8, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {getIcon(score)}
        {getLabel(score)}
      </motion.div>
    </div>
  );
}
