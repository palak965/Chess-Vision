import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertOctagon, PhoneCall, CheckSquare, Square,
  ChevronDown, ChevronUp, Lock, ShieldAlert, ExternalLink, Clock
} from "lucide-react";

export function GoldenHour() {
  const [timeLeft, setTimeLeft] = useState(60 * 60);
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [expandedBank, setExpandedBank] = useState<string | null>(null);

  useEffect(() => {
    const t = setInterval(() => setTimeLeft((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const toggleCheck = (id: string) => setChecks((p) => ({ ...p, [id]: !p[id] }));

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const urgencyPct = Math.round(((3600 - timeLeft) / 3600) * 100);

  const checklist = [
    { id: "receipt", text: "Screenshot the transaction receipt" },
    { id: "upi", text: "Note the fraudster's UPI ID / phone number" },
    { id: "chat", text: "Save all chat messages / call logs" },
    { id: "time", text: "Note the exact time of transaction" },
    { id: "docs", text: "Collect any documents shared by fraudster" },
  ];

  const completedCount = Object.values(checks).filter(Boolean).length;

  const banks = [
    { id: "sbi", name: "SBI", full: "State Bank of India", phone: "1800 11 1109", steps: ["Call helpline immediately", "Press 1 for unauthorized transactions", "Provide your account number and transaction details"] },
    { id: "hdfc", name: "HDFC", full: "HDFC Bank", phone: "1800 202 6161", steps: ["Call from registered mobile number", "Select language and report fraudulent UPI transaction", "Request emergency account freeze"] },
    { id: "icici", name: "ICICI", full: "ICICI Bank", phone: "1800 2662", steps: ["Call immediately and select fraud reporting option", "Provide transaction ID and UPI handle of fraudster"] },
    { id: "axis", name: "Axis", full: "Axis Bank", phone: "1860 419 5555", steps: ["Use emergency services option to block account", "Report the fraudulent UPI ID to bank"] },
  ];

  return (
    <div className="w-full max-w-[860px] mx-auto py-10 px-5 flex flex-col gap-7">

      {/* Emergency Banner */}
      <motion.div
        className="relative rounded-[22px] overflow-hidden border-2 border-destructive/30 glow-red"
        initial={{ opacity: 0, y: -16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="absolute inset-0 bg-destructive/6" />
        <div className="absolute inset-0 animate-pulse bg-destructive/3" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5 p-6 md:p-7">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-destructive/15 border border-destructive/25 flex items-center justify-center shrink-0 animate-danger-pulse">
              <ShieldAlert className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <p className="text-[11px] font-black tracking-[0.18em] uppercase text-destructive/70 mb-0.5">Emergency Protocol Active</p>
              <h1 className="text-[20px] md:text-[24px] font-black tracking-[-0.01em] text-destructive leading-tight">
                Act Within 60 Minutes
              </h1>
              <p className="text-[13px] text-white/50 font-medium mt-0.5">
                Banks can reverse fraudulent transactions within the golden hour.
              </p>
            </div>
          </div>

          {/* Countdown */}
          <div className="shrink-0 flex flex-col items-center bg-black/50 rounded-2xl px-7 py-4 border border-destructive/20 min-w-[140px]">
            <div className="flex items-center gap-1.5 mb-1">
              <Clock className="w-3 h-3 text-destructive/60" />
              <span className="text-[9px] font-black tracking-[0.2em] uppercase text-white/30">Expires In</span>
            </div>
            <span
              className="text-[40px] font-black font-mono tabular-nums leading-none tracking-[-0.03em]"
              style={{ color: timeLeft < 600 ? "#ff2d55" : "#ffffff" }}
            >
              {formatTime(timeLeft)}
            </span>
            {/* Progress bar */}
            <div className="w-full h-0.5 bg-white/5 rounded-full mt-3 overflow-hidden">
              <motion.div
                className="h-full bg-destructive rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${urgencyPct}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Left col */}
        <div className="flex flex-col gap-5">

          {/* 1930 CTA */}
          <motion.div
            className="gradient-border glass-card rounded-[22px] p-6 flex flex-col gap-5"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <h2 className="text-[17px] font-black tracking-[-0.01em]">National Cyber Crime Helpline</h2>
              <p className="text-[12px] text-white/40 mt-1 font-medium">Call immediately — agents can help freeze fraudulent transactions in real time.</p>
            </div>

            <a
              href="tel:1930"
              className="shimmer-btn group relative w-full py-5 rounded-[16px] bg-destructive text-white font-black text-[36px] tracking-[0.06em] flex items-center justify-center gap-4 transition-all glow-red"
              data-testid="btn-call-1930"
            >
              <PhoneCall className="w-8 h-8 animate-pulse" />
              1930
            </a>

            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 text-[12px] text-primary/70 hover:text-primary font-semibold transition-colors"
            >
              File FIR at cybercrime.gov.in
              <ExternalLink className="w-3 h-3" />
            </a>
          </motion.div>

          {/* Evidence checklist */}
          <motion.div
            className="gradient-border glass-card rounded-[22px] p-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="flex items-center gap-2.5 text-[15px] font-black">
                <Lock className="w-4 h-4 text-primary" />
                Evidence Vault
              </h3>
              <span className="text-[11px] font-bold text-white/30 tabular-nums">
                {completedCount}/{checklist.length}
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1 bg-white/[0.05] rounded-full mb-5 overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                animate={{ width: `${(completedCount / checklist.length) * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </div>

            <div className="flex flex-col gap-2">
              {checklist.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-[12px] border text-left transition-all duration-200 ${
                    checks[item.id]
                      ? "bg-primary/8 border-primary/20 text-white"
                      : "bg-black/25 border-white/[0.05] text-white/50 hover:text-white/75 hover:bg-white/[0.04]"
                  }`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  data-testid={`check-${item.id}`}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={`shrink-0 transition-colors ${checks[item.id] ? "text-primary" : "text-white/20"}`}>
                    {checks[item.id] ? <CheckSquare className="w-4.5 h-4.5" /> : <Square className="w-4.5 h-4.5" />}
                  </div>
                  <span className={`text-[13px] font-medium transition-all ${checks[item.id] ? "line-through opacity-60" : ""}`}>
                    {item.text}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right col: bank freeze */}
        <motion.div
          className="gradient-border glass-card rounded-[22px] p-6 h-fit"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="text-[15px] font-black mb-1">Bank Freeze Protocols</h3>
          <p className="text-[12px] text-white/35 font-medium mb-5">Select your bank for emergency freeze steps.</p>

          <div className="flex flex-col gap-2.5">
            {banks.map((bank, i) => (
              <motion.div
                key={bank.id}
                className="rounded-[14px] border border-white/[0.07] bg-black/25 overflow-hidden"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38 + i * 0.07 }}
              >
                <button
                  onClick={() => setExpandedBank(expandedBank === bank.id ? null : bank.id)}
                  className="w-full flex items-center justify-between px-5 py-4 hover:bg-white/[0.04] transition-colors"
                  data-testid={`btn-bank-${bank.id}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-black tracking-[0.1em] uppercase px-2.5 py-1 rounded-md bg-white/[0.06] text-white/60 border border-white/[0.07]">
                      {bank.name}
                    </span>
                    <span className="text-[13px] font-semibold text-white/70">{bank.full}</span>
                  </div>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${expandedBank === bank.id ? "bg-primary/15 text-primary" : "text-white/25"}`}>
                    {expandedBank === bank.id ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </div>
                </button>

                <AnimatePresence>
                  {expandedBank === bank.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 border-t border-white/[0.05] flex flex-col gap-3 pt-4">
                        <a
                          href={`tel:${bank.phone}`}
                          className="flex items-center gap-3 bg-destructive/8 border border-destructive/20 px-4 py-3 rounded-[10px] hover:bg-destructive/12 transition-colors"
                        >
                          <PhoneCall className="w-4 h-4 text-destructive shrink-0" />
                          <span className="font-mono font-black text-[18px] text-white">{bank.phone}</span>
                        </a>
                        <ul className="flex flex-col gap-2">
                          {bank.steps.map((step, j) => (
                            <li key={j} className="flex items-start gap-2.5 text-[12px] text-white/50 font-medium leading-relaxed">
                              <span className="shrink-0 w-4 h-4 rounded-full bg-white/[0.06] flex items-center justify-center text-[9px] font-bold text-white/30 mt-0.5">{j + 1}</span>
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
