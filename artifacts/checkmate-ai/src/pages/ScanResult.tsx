import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Crosshair, Database, AlertTriangle, ShieldCheck,
  FileSearch, ArrowRight, XCircle, PhoneCall, Camera, AlertCircle,
  RotateCcw
} from "lucide-react";
import { TrustMeter } from "@/components/TrustMeter";
import { analyzeFraud, FraudAnalysisResult } from "@/lib/fraudAnalysis";

type ScanResultProps = {
  text: string;
  hasImage: boolean;
  onReset: () => void;
  onGoToGoldenHour: () => void;
};

const SCAN_STEPS = [
  { text: "Analyzing linguistic patterns", icon: FileSearch },
  { text: "Checking UPI & payment red flags", icon: Crosshair },
  { text: "Cross-referencing 4M+ scam reports", icon: Database },
];

export function ScanResult({ text, hasImage, onReset, onGoToGoldenHour }: ScanResultProps) {
  const [scanStep, setScanStep] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [result, setResult] = useState<FraudAnalysisResult | null>(null);

  useEffect(() => {
    const timers = [
      setTimeout(() => setScanStep(1), 700),
      setTimeout(() => setScanStep(2), 1500),
      setTimeout(() => setScanStep(3), 2200),
      setTimeout(() => {
        setResult(analyzeFraud(text, hasImage));
        setIsDone(true);
      }, 3000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [text, hasImage]);

  return (
    <AnimatePresence mode="wait">
      {!isDone ? (
        <motion.div
          key="scanning"
          className="w-full max-w-[700px] mx-auto min-h-[75vh] flex flex-col items-center justify-center px-5 gap-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.97, filter: "blur(4px)", transition: { duration: 0.25 } }}
        >
          {/* Radar */}
          <div className="relative w-[220px] h-[220px] flex items-center justify-center">
            {[1, 0.7, 0.45].map((scale, i) => (
              <div
                key={i}
                className="absolute inset-0 rounded-full border border-primary/20 animate-radar-ring"
                style={{ animationDelay: `${i * 0.7}s`, animationDuration: "2.1s" }}
              />
            ))}
            <div
              className="absolute inset-[18px] rounded-full border border-primary/10 animate-cyber-slow"
              style={{ borderStyle: "dashed" }}
            />
            <div
              className="absolute inset-[36px] rounded-full border border-primary/15 animate-cyber-reverse"
              style={{ borderStyle: "dashed" }}
            />
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <div className="animate-scanline" />
            </div>
            <div className="relative z-10 w-14 h-14 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center glow-cyan">
              <Shield className="w-7 h-7 text-primary" />
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <h2 className="text-[22px] font-black tracking-[0.08em] uppercase text-white/90">
              Scanning for Fraud Patterns
            </h2>
            <p className="text-[13px] text-white/30 font-medium">AI forensic analysis in progress</p>
          </div>

          <div className="flex flex-col gap-3 w-full max-w-[400px]">
            {SCAN_STEPS.map((step, i) => (
              <motion.div
                key={i}
                className={`flex items-center gap-4 px-5 py-3.5 rounded-[14px] border transition-all duration-500 ${
                  scanStep > i
                    ? "bg-primary/8 border-primary/20 text-primary"
                    : "bg-black/30 border-white/[0.05] text-white/25"
                }`}
                animate={scanStep === i + 1 ? { x: [0, -2, 2, 0] } : {}}
                transition={{ duration: 0.3 }}
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${scanStep > i ? "bg-primary/15" : "bg-white/[0.04]"}`}>
                  <step.icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[13px] font-mono font-medium flex-1">{step.text}</span>
                {scanStep > i && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 rounded-full bg-primary"
                    style={{ boxShadow: "0 0 8px 2px rgba(0,212,255,0.6)" }}
                  />
                )}
                {scanStep === i && (
                  <div className="w-2 h-2 rounded-full bg-white/20 animate-pulse" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : result ? (
        <motion.div
          key="result"
          className="w-full max-w-[860px] mx-auto py-12 px-5 flex flex-col gap-8"
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[13px] font-black tracking-[0.18em] uppercase text-white/35 mb-1">
                Forensic Report
              </h2>
              <h1 className="text-[28px] font-black tracking-[-0.02em]">Diagnostic Result</h1>
            </div>
            <button
              onClick={onReset}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] font-semibold text-[13px] text-white/60 hover:text-white/90 transition-all border border-white/[0.07]"
              data-testid="btn-scan-new"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              New Scan
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-6">
            {/* Trust Meter */}
            <motion.div
              className="gradient-border glass-card rounded-[24px] p-6 flex flex-col items-center justify-center"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <TrustMeter score={result.score} />
            </motion.div>

            {/* Details column */}
            <div className="flex flex-col gap-5">
              {/* Forensic reasons */}
              <motion.div
                className="gradient-border glass-card rounded-[24px] p-6"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="flex items-center gap-2.5 text-[13px] font-black tracking-[0.12em] uppercase text-white/50 mb-5">
                  <Crosshair className="w-4 h-4 text-primary" />
                  Forensic Analysis
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {result.reasons.map((reason, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start gap-3 px-4 py-3 rounded-[12px] bg-black/30 border border-white/[0.05]"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="mt-0.5 shrink-0">
                        {result.riskLevel === "high" ? (
                          <XCircle className="w-4 h-4 text-destructive" />
                        ) : result.riskLevel === "suspicious" ? (
                          <AlertCircle className="w-4 h-4 text-amber-400" />
                        ) : (
                          <ShieldCheck className="w-4 h-4 text-[#00ff88]" />
                        )}
                      </div>
                      <span className="text-[13px] text-white/75 leading-relaxed">{reason}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Action plan */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { step: 1, title: "Block & Report", desc: "Block sender on payment app", icon: AlertTriangle, delay: 0.55 },
                  { step: 2, title: "Save Evidence", desc: "Screenshot & note all IDs", icon: Camera, delay: 0.62 },
                  { step: 3, title: "File FIR", desc: "cybercrime.gov.in", icon: Shield, delay: 0.69 },
                ].map((card) => (
                  <ActionCard key={card.step} {...card} />
                ))}
              </div>

              {/* Golden hour CTA */}
              {result.riskLevel !== "low" && (
                <motion.button
                  onClick={onGoToGoldenHour}
                  className="relative w-full py-4 rounded-[16px] bg-destructive font-black text-[14px] tracking-[0.1em] uppercase flex items-center justify-center gap-3 transition-all glow-red shimmer-btn"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.015, boxShadow: "0 0 40px 10px rgba(255,45,85,0.3)" }}
                  whileTap={{ scale: 0.975 }}
                  data-testid="btn-golden-hour"
                >
                  <PhoneCall className="w-5 h-5 animate-pulse" />
                  Enter Golden Hour Portal
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ActionCard({
  step, title, desc, icon: Icon, delay
}: {
  step: number; title: string; desc: string; icon: React.ElementType; delay: number;
}) {
  return (
    <motion.div
      className="gradient-border glass-card rounded-[18px] p-4 flex flex-col gap-3 relative overflow-hidden group"
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute bottom-0 right-0 opacity-[0.04] group-hover:opacity-[0.07] transition-opacity">
        <Icon className="w-16 h-16" />
      </div>
      <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[11px] font-black text-primary">
        {step}
      </div>
      <div>
        <p className="font-bold text-[13px] text-white/90">{title}</p>
        <p className="text-[11px] text-white/35 mt-0.5 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}
