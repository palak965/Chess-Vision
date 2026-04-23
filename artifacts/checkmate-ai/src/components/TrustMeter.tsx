import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck, AlertCircle } from "lucide-react";

export function TrustMeter({ score }: { score: number }) {
  const [currentScore, setCurrentScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScore(score);
    }, 500);
    return () => clearTimeout(timer);
  }, [score]);

  const getColor = (s: number) => {
    if (s <= 30) return "#ff2d55"; // Destructive/Red
    if (s <= 60) return "#ffb800"; // Amber/Orange
    return "#00ff88"; // Green
  };

  const getStatusText = (s: number) => {
    if (s <= 30) return "HIGH RISK — SCAM DETECTED";
    if (s <= 60) return "SUSPICIOUS — PROCEED WITH CAUTION";
    return "LIKELY SAFE";
  };

  const getIcon = (s: number) => {
    if (s <= 30) return <AlertTriangle className="w-8 h-8 text-[#ff2d55]" />;
    if (s <= 60) return <AlertCircle className="w-8 h-8 text-[#ffb800]" />;
    return <ShieldCheck className="w-8 h-8 text-[#00ff88]" />;
  };

  const color = getColor(score);
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (currentScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Background track */}
        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            fill="transparent"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="12"
          />
          {/* Animated fill */}
          <motion.circle
            cx="128"
            cy="128"
            r="120"
            fill="transparent"
            stroke={color}
            strokeWidth="12"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 8px ${color})`,
            }}
          />
        </svg>

        <div className="flex flex-col items-center z-10">
          <motion.span 
            className="text-6xl font-black tabular-nums tracking-tighter"
            style={{ color }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {Math.round(currentScore)}
          </motion.span>
          <span className="text-muted-foreground text-sm uppercase font-semibold tracking-widest mt-1">
            Trust Score
          </span>
        </div>
      </div>

      <motion.div 
        className="mt-8 flex items-center gap-3 px-6 py-3 rounded-full glass-card border"
        style={{ borderColor: `${color}40` }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        {getIcon(score)}
        <span className="font-bold tracking-wide" style={{ color }}>
          {getStatusText(score)}
        </span>
      </motion.div>
    </div>
  );
}
