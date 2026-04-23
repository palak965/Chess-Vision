import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Crosshair, Database, AlertTriangle, ShieldCheck,
  FileSearch, ArrowRight, XCircle, PhoneCall, Camera, AlertCircle, RotateCcw,
  ChevronDown, ExternalLink, Copy, Check
} from "lucide-react";
import { TrustMeter } from "@/components/TrustMeter";
import { analyzeFraud, FraudAnalysisResult } from "@/lib/fraudAnalysis";

type Props = { text: string; hasImage: boolean; onReset: () => void; onGoToGoldenHour: () => void };

const STEPS = [
  { text: "Analyzing linguistic patterns",           icon: FileSearch },
  { text: "Checking UPI & payment red flags",        icon: Crosshair },
  { text: "Cross-referencing 4M+ scam reports",      icon: Database },
];

/* ─────────────────────────────────────────────────────────
   EvidenceChecklist — interactive checklist inside card 2
───────────────────────────────────────────────────────── */
const EVIDENCE_ITEMS = [
  "Screenshot the full transaction receipt (amount, time, UPI ID)",
  "Save the fraudster's UPI ID / phone number",
  "Screenshot all WhatsApp / SMS messages from the sender",
  "Note the exact date and time of the transaction",
  "Save any documents, offer letters, or images they shared",
  "Record the fraudster's bank account name if visible",
];

function EvidenceChecklist() {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);
  const doneCount = Object.values(checked).filter(Boolean).length;

  const copyAll = () => {
    const text = EVIDENCE_ITEMS.map((item, i) => `${checked[i] ? "[x]" : "[ ]"} ${item}`).join("\n");
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between mb-0.5">
        <span className="text-[11px] font-semibold text-[#94A3B8]">{doneCount}/{EVIDENCE_ITEMS.length} items saved</span>
        <button
          onClick={copyAll}
          className="flex items-center gap-1 text-[11px] font-semibold text-blue-500 hover:text-blue-700 transition-colors"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          {copied ? "Copied!" : "Copy list"}
        </button>
      </div>

      <div className="w-full h-1 bg-[#F1F5F9] rounded-full overflow-hidden mb-1">
        <motion.div
          className="h-full bg-amber-400 rounded-full"
          animate={{ width: `${(doneCount / EVIDENCE_ITEMS.length) * 100}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      </div>

      {EVIDENCE_ITEMS.map((item, i) => (
        <button
          key={i}
          onClick={() => setChecked((p) => ({ ...p, [i]: !p[i] }))}
          className={`flex items-start gap-3 px-3.5 py-2.5 rounded-lg border text-left transition-all duration-200 ${
            checked[i]
              ? "bg-amber-50 border-amber-100 text-amber-800"
              : "bg-[#F8FAFC] border-[#E5E7EB] text-[#64748B] hover:border-amber-200"
          }`}
        >
          <div className={`shrink-0 mt-0.5 w-4 h-4 rounded border flex items-center justify-center transition-all ${
            checked[i] ? "bg-amber-400 border-amber-400" : "border-[#CBD5E1] bg-white"
          }`}>
            {checked[i] && <Check className="w-2.5 h-2.5 text-white" />}
          </div>
          <span className={`text-[12px] font-medium leading-snug ${checked[i] ? "line-through opacity-60" : ""}`}>
            {item}
          </span>
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   ActionCard — expandable accordion step card
───────────────────────────────────────────────────────── */
function ActionCard({
  step, title, summary, icon: Icon, iconColor, iconBg, content,
}: {
  step: number;
  title: string;
  summary: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  content: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card-surface overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-4 px-5 py-4 hover:bg-[#F8FAFC] transition-colors text-left"
      >
        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${iconBg}`}>
          <Icon className={`w-4.5 h-4.5 ${iconColor}`} />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[10px] font-black text-[#94A3B8] tracking-[0.1em] uppercase">Step {step}</span>
          <p className="text-[14px] font-bold text-[#0F172A] leading-tight">{title}</p>
          <p className="text-[12px] text-[#64748B] font-medium mt-0.5">{summary}</p>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown className="w-4.5 h-4.5 text-[#94A3B8]" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-3 border-t border-[#F1F5F9]">
              {content}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   ScanResult — main page
───────────────────────────────────────────────────────── */
export function ScanResult({ text, hasImage, onReset, onGoToGoldenHour }: Props) {
  const [step, setStep]     = useState(0);
  const [done, setDone]     = useState(false);
  const [result, setResult] = useState<FraudAnalysisResult | null>(null);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 700),
      setTimeout(() => setStep(2), 1500),
      setTimeout(() => setStep(3), 2200),
      setTimeout(() => {
        setResult(analyzeFraud(text, hasImage));
        setDone(true);
      }, 3000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [text, hasImage]);

  return (
    <AnimatePresence mode="wait">
      {!done ? (
        /* ── Scanning view ── */
        <motion.div
          key="scanning"
          className="max-w-[560px] mx-auto px-5 py-20 flex flex-col items-center gap-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {/* Radar */}
          <div className="relative w-[180px] h-[180px] flex items-center justify-center">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="absolute inset-0 rounded-full border border-blue-200 animate-radar-ring"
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
            <h2 className="text-[20px] font-black tracking-[-0.01em] text-[#0F172A]">
              Scanning for Fraud Patterns
            </h2>
            <p className="text-[13px] text-[#94A3B8] mt-1 font-medium">
              AI forensic analysis in progress…
            </p>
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
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 rounded-full bg-blue-500"
                  />
                )}
                {step === i && <div className="w-2 h-2 rounded-full bg-[#CBD5E1] animate-pulse" />}
              </motion.div>
            ))}
          </div>
        </motion.div>
      ) : result ? (
        /* ── Result view ── */
        <motion.div
          key="result"
          className="max-w-[860px] mx-auto px-5 py-12 flex flex-col gap-7"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Page header */}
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
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <TrustMeter score={result.score} />
            </motion.div>

            {/* Right column */}
            <div className="flex flex-col gap-5">

              {/* Forensic reasons */}
              <motion.div
                className="card-surface p-6"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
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
                        {result.riskLevel === "high"
                          ? <XCircle     className="w-4 h-4 text-red-600" />
                          : result.riskLevel === "suspicious"
                          ? <AlertCircle className="w-4 h-4 text-amber-600" />
                          : <ShieldCheck className="w-4 h-4 text-green-600" />}
                      </div>
                      {r}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Action cards — expandable accordions */}
              <motion.div
                className="flex flex-col gap-2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.52, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-[0.08em] mb-1">Action Plan — tap to expand</p>

                <ActionCard
                  step={1}
                  title="Block & Report"
                  summary="Block the sender immediately on all payment apps"
                  icon={AlertTriangle}
                  iconColor="text-red-600"
                  iconBg="bg-red-50 border-red-100"
                  content={
                    <div className="flex flex-col gap-3">
                      <p className="text-[13px] text-[#64748B] font-medium leading-relaxed">
                        Block the fraudster on every platform to prevent further contact, and report the UPI ID so others are protected.
                      </p>
                      <div className="flex flex-col gap-2">
                        {[
                          { app: "PhonePe",    steps: "Go to transaction → 3-dot menu → Report" },
                          { app: "Google Pay", steps: "Open chat → Block & Report contact" },
                          { app: "Paytm",      steps: "Transaction history → Report fraud" },
                          { app: "BHIM / UPI", steps: "Contact your bank to block the UPI ID" },
                        ].map((a) => (
                          <div key={a.app} className="flex items-start gap-2.5 px-3.5 py-2.5 bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg">
                            <span className="text-[11px] font-black text-blue-600 uppercase tracking-wide min-w-[72px] mt-0.5">{a.app}</span>
                            <span className="text-[12px] text-[#64748B] font-medium leading-snug">{a.steps}</span>
                          </div>
                        ))}
                      </div>
                      <a
                        href="https://cybercrime.gov.in/Webform/Accept.aspx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-red-700 hover:bg-red-800 text-white text-[12px] font-bold transition-colors"
                      >
                        Report on National Cyber Crime Portal
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  }
                />

                <ActionCard
                  step={2}
                  title="Save Evidence"
                  summary="Preserve proof before it disappears"
                  icon={Camera}
                  iconColor="text-amber-600"
                  iconBg="bg-amber-50 border-amber-100"
                  content={
                    <div className="flex flex-col gap-3">
                      <p className="text-[13px] text-[#64748B] font-medium leading-relaxed">
                        Evidence collected now is critical for your FIR and bank dispute. Tick each item as you go.
                      </p>
                      <EvidenceChecklist />
                    </div>
                  }
                />

                <ActionCard
                  step={3}
                  title="File an FIR Online"
                  summary="Lodge a complaint at cybercrime.gov.in — takes ~10 min"
                  icon={Shield}
                  iconColor="text-blue-600"
                  iconBg="bg-blue-50 border-blue-100"
                  content={
                    <div className="flex flex-col gap-3">
                      <p className="text-[13px] text-[#64748B] font-medium leading-relaxed">
                        Filing an FIR creates an official record and triggers the bank hold process. Do this immediately.
                      </p>
                      <div className="flex flex-col gap-2">
                        {[
                          "Visit cybercrime.gov.in and click \"Report Cyber Crime\"",
                          "Select \"Financial Fraud\" as the category",
                          "Enter transaction details, fraudster's UPI/phone, and amount lost",
                          "Upload your screenshots as supporting evidence",
                          "Submit and note your complaint reference ID",
                        ].map((s, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-[12px] text-[#64748B] font-medium">
                            <span className="shrink-0 w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[10px] font-black text-blue-600 mt-0.5">
                              {i + 1}
                            </span>
                            {s}
                          </div>
                        ))}
                      </div>
                      <a
                        href="https://cybercrime.gov.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[12px] font-bold transition-colors"
                      >
                        Open cybercrime.gov.in
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  }
                />
              </motion.div>

              {/* Golden Hour CTA */}
              {result.riskLevel !== "low" && (
                <motion.button
                  onClick={onGoToGoldenHour}
                  className="btn-danger w-full py-4 flex items-center justify-center gap-3 text-[14px] font-bold tracking-[0.02em]"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.82, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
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
