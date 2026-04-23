import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Crosshair, Database, AlertTriangle, ShieldCheck,
  FileSearch, ArrowRight, XCircle, PhoneCall, Camera, AlertCircle, RotateCcw
} from "lucide-react";
import { TrustMeter } from "@/components/TrustMeter";
import { analyzeFraud, FraudAnalysisResult } from "@/lib/fraudAnalysis";

type Props = { text: string; hasImage: boolean; onReset: () => void; onGoToGoldenHour: () => void };

const STEPS = [
  { text: "Analyzing linguistic patterns",           icon: FileSearch },
  { text: "Checking UPI & payment red flags",        icon: Crosshair },
  { text: "Cross-referencing 4M+ scam reports",      icon: Database },
];

export function ScanResult({ text, hasImage, onReset, onGoToGoldenHour }: Props) {
  const [step, setStep]   = useState(0);
  const [done, setDone]   = useState(false);
  const [result, setResult] = useState<FraudAnalysisResult | null>(null);

  useEffect(() => {
    const t = [
      setTimeout(() => setStep(1), 700),
      setTimeout(() => setStep(2), 1500),
      setTimeout(() => setStep(3), 2200),
      setTimeout(() => { setResult(analyzeFraud(text, hasImage)); setDone(true); }, 3000),
    ];
    return () => t.forEach(clearTimeout);
  }, [text, hasImage]);

  return (
    <AnimatePresence mode="wait">
      {!done ? (
        /* ── Scanning ── */
        <motion.div
          key="scanning"
          className="max-w-[560px] mx-auto px-5 py-20 flex flex-col items-center gap-12"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {/* Radar */}
          <div className="relative w-[180px] h-[180px] flex items-center justify-center">
            {[1, 0.7, 0.45].map((_, i) => (
              <div key={i} className="absolute inset-0 rounded-full border border-blue-200 animate-radar-ring"
                style={{ animationDelay: `${i * 0.75}s`, animationDuration: "2.2s" }}
              />
            ))}
            <div className="absolute inset-[14px] rounded-full border border-dashed border-blue-200 animate-spin-slow" />
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <div className="animate-scanline" />
            </div>
            <div className="relative z-10 w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-100">
              <Shield className="w-6 h-6 text-white" />
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-[20px] font-black tracking-[-0.01em] text-[#0F172A]">Scanning for Fraud Patterns</h2>
            <p className="text-[13px] text-[#94A3B8] mt-1 font-medium">AI forensic analysis in progress…</p>
          </div>

          <div className="flex flex-col gap-2.5 w-full">
            {STEPS.map((s, i) => (
              <motion.div
                key={i}
                className={`flex items-center gap-4 px-5 py-3.5 rounded-xl border transition-all duration-400 ${
                  step > i
                    ? "bg-blue-50 border-blue-200 text-blue-700"
                    : "bg-white border-[#E5E7EB] text-[#94A3B8]"
                }`}
                animate={step === i + 1 ? { x: [0, -2, 2, 0] } : {}}
                transition={{ duration: 0.25 }}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${step > i ? "bg-blue-100" : "bg-[#F1F5F9]"}`}>
                  <s.icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-[13px] font-mono font-medium flex-1">{s.text}</span>
                {step > i && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="w-2 h-2 rounded-full bg-blue-500"
                  />
                )}
                {step === i && <div className="w-2 h-2 rounded-full bg-[#CBD5E1] animate-pulse" />}
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : result ? (
        /* ── Result ── */
        <motion.div
          key="result"
          className="max-w-[860px] mx-auto px-5 py-12 flex flex-col gap-7"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-label mb-1">Forensic Report</p>
              <h1 className="text-[26px] font-black tracking-[-0.02em] text-[#0F172A]">Diagnostic Result</h1>
            </div>
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#E5E7EB] text-[13px] font-semibold text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-all shadow-sm"
              data-testid="btn-scan-new"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              New Scan
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.65fr] gap-6">
            {/* Trust Meter */}
            <motion.div
              className="card-surface p-6 flex flex-col items-center justify-center"
              initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <TrustMeter score={result.score} />
            </motion.div>

            {/* Details */}
            <div className="flex flex-col gap-5">

              {/* Forensic reasons */}
              <motion.div
                className="card-surface p-6"
                initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="flex items-center gap-2 text-[13px] font-black tracking-[0.06em] uppercase text-[#64748B] mb-4">
                  <Crosshair className="w-4 h-4 text-blue-500" />
                  Forensic Analysis
                </h3>
                <ul className="flex flex-col gap-2">
                  {result.reasons.map((r, i) => (
                    <motion.li
                      key={i}
                      className={`flex items-start gap-3 px-4 py-3 rounded-[10px] border text-[13px] font-medium leading-relaxed ${
                        result.riskLevel === "high"
                          ? "bg-red-50 border-red-100 text-red-800"
                          : result.riskLevel === "suspicious"
                          ? "bg-amber-50 border-amber-100 text-amber-800"
                          : "bg-green-50 border-green-100 text-green-800"
                      }`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.07, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="mt-0.5 shrink-0">
                        {result.riskLevel === "high"   ? <XCircle     className="w-4 h-4 text-red-600" /> :
                         result.riskLevel === "suspicious" ? <AlertCircle className="w-4 h-4 text-amber-600" /> :
                         <ShieldCheck className="w-4 h-4 text-green-600" />}
                      </div>
                      {r}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Action cards */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { n: 1, title: "Block & Report", desc: "Block sender on payment app", icon: AlertTriangle, delay: 0.52 },
                  { n: 2, title: "Save Evidence",  desc: "Screenshot & note all IDs",   icon: Camera,        delay: 0.59 },
                  { n: 3, title: "File FIR",        desc: "cybercrime.gov.in",           icon: Shield,        delay: 0.66 },
                ].map((c) => (
                  <motion.div
                    key={c.n}
                    className="card-surface p-4 flex flex-col gap-3"
                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: c.delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[11px] font-black text-blue-600">
                      {c.n}
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-[#0F172A]">{c.title}</p>
                      <p className="text-[11px] text-[#94A3B8] mt-0.5">{c.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Golden hour CTA */}
              {result.riskLevel !== "low" && (
                <motion.button
                  onClick={onGoToGoldenHour}
                  className="btn-danger w-full py-4 flex items-center justify-center gap-3 text-[14px] font-bold tracking-[0.02em]"
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.82, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                  data-testid="btn-golden-hour"
                >
                  <PhoneCall className="w-4.5 h-4.5" />
                  Enter Golden Hour Emergency Portal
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
