import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertOctagon, PhoneCall, CheckSquare, Square,
  ChevronDown, ChevronUp, Lock, ExternalLink, Clock, ShieldAlert
} from "lucide-react";

export function GoldenHour() {
  const [timeLeft, setTimeLeft]     = useState(60 * 60);
  const [checks, setChecks]         = useState<Record<string, boolean>>({});
  const [expandedBank, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const t = setInterval(() => setTimeLeft((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  const elapsed  = 3600 - timeLeft;
  const elapsedPct = Math.round((elapsed / 3600) * 100);

  const checklist = [
    { id: "receipt", text: "Screenshot the transaction receipt" },
    { id: "upi",     text: "Note the fraudster's UPI ID / phone number" },
    { id: "chat",    text: "Save all chat messages / call logs" },
    { id: "time",    text: "Note the exact time of transaction" },
    { id: "docs",    text: "Collect any documents shared by fraudster" },
  ];

  const banks = [
    { id: "sbi",   name: "SBI",   full: "State Bank of India", phone: "1800 11 1109", steps: ["Call helpline immediately", "Press 1 for unauthorized transactions", "Provide account number and transaction details"] },
    { id: "hdfc",  name: "HDFC",  full: "HDFC Bank",           phone: "1800 202 6161", steps: ["Call from registered mobile number", "Select language, report fraudulent UPI transaction", "Request emergency account freeze"] },
    { id: "icici", name: "ICICI", full: "ICICI Bank",          phone: "1800 2662",     steps: ["Call immediately, select fraud reporting option", "Provide transaction ID and fraudster's UPI handle"] },
    { id: "axis",  name: "Axis",  full: "Axis Bank",           phone: "1860 419 5555", steps: ["Use emergency services option to block account", "Report the fraudulent UPI ID to the bank"] },
  ];

  const checkedCount = Object.values(checks).filter(Boolean).length;

  return (
    <div className="max-w-[860px] mx-auto px-5 py-10 flex flex-col gap-6">

      {/* ── Alert banner ── */}
      <motion.div
        className="rounded-[16px] border-2 border-red-200 bg-red-50 p-6 flex flex-col md:flex-row items-center justify-between gap-5 animate-danger-ring"
        initial={{ opacity: 0, y: -14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5.5 h-5.5 text-red-700" />
          </div>
          <div>
            <p className="text-[11px] font-black tracking-[0.14em] uppercase text-red-500 mb-0.5">Emergency Protocol Active</p>
            <h1 className="text-[21px] font-black tracking-[-0.01em] text-red-800 leading-tight">Act Within 60 Minutes</h1>
            <p className="text-[13px] text-red-600/80 font-medium mt-0.5">Banks can reverse transactions within the golden hour window.</p>
          </div>
        </div>

        {/* Countdown */}
        <div className="shrink-0 flex flex-col items-center bg-white border border-red-100 rounded-xl px-6 py-4 min-w-[132px] shadow-sm">
          <div className="flex items-center gap-1.5 mb-1">
            <Clock className="w-3 h-3 text-[#94A3B8]" />
            <span className="text-[9px] font-black tracking-[0.18em] uppercase text-[#94A3B8]">Expires In</span>
          </div>
          <span className="text-[38px] font-black font-mono tabular-nums leading-none tracking-[-0.03em] text-red-700">
            {fmt(timeLeft)}
          </span>
          {/* Elapsed bar */}
          <div className="w-full h-0.5 bg-red-100 rounded-full mt-3 overflow-hidden">
            <motion.div
              className="h-full bg-red-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${elapsedPct}%` }}
              transition={{ duration: 1 }}
            />
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Left col */}
        <div className="flex flex-col gap-5">

          {/* 1930 card */}
          <motion.div
            className="card-surface p-6 flex flex-col gap-5"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <h2 className="text-[17px] font-black text-[#0F172A] tracking-[-0.01em]">National Cyber Crime Helpline</h2>
              <p className="text-[12px] text-[#64748B] font-medium mt-1">Call immediately — agents can help freeze fraudulent transactions in real time.</p>
            </div>

            <a
              href="tel:1930"
              className="block w-full py-5 rounded-[12px] bg-red-700 hover:bg-red-800 text-white font-black text-[38px] tracking-[0.06em] text-center flex items-center justify-center gap-4 transition-all shadow-sm shadow-red-100"
              data-testid="btn-call-1930"
            >
              <PhoneCall className="w-8 h-8 animate-pulse-subtle" />
              1930
            </a>

            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 text-[12px] text-blue-600 hover:text-blue-800 font-semibold transition-colors"
            >
              File FIR at cybercrime.gov.in
              <ExternalLink className="w-3 h-3" />
            </a>
          </motion.div>

          {/* Evidence checklist */}
          <motion.div
            className="card-surface p-6"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="flex items-center gap-2 text-[15px] font-black text-[#0F172A]">
                <Lock className="w-4 h-4 text-blue-500" />
                Evidence Vault
              </h3>
              <span className="text-[11px] font-bold text-[#94A3B8] tabular-nums">{checkedCount}/{checklist.length}</span>
            </div>

            {/* Progress */}
            <div className="w-full h-1 bg-[#F1F5F9] rounded-full mb-4 overflow-hidden">
              <motion.div
                className="h-full bg-blue-500 rounded-full"
                animate={{ width: `${(checkedCount / checklist.length) * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </div>

            <div className="flex flex-col gap-2">
              {checklist.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => setChecks((p) => ({ ...p, [item.id]: !p[item.id] }))}
                  className={`flex items-center gap-3 px-4 py-3 rounded-[10px] border text-left transition-all duration-200 ${
                    checks[item.id]
                      ? "bg-blue-50 border-blue-200 text-blue-800"
                      : "bg-[#F8FAFC] border-[#E5E7EB] text-[#64748B] hover:border-blue-200 hover:bg-blue-50/50"
                  }`}
                  initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.28 + i * 0.05 }}
                  whileTap={{ scale: 0.985 }}
                  data-testid={`check-${item.id}`}
                >
                  <div className={`shrink-0 ${checks[item.id] ? "text-blue-500" : "text-[#CBD5E1]"}`}>
                    {checks[item.id] ? <CheckSquare className="w-4.5 h-4.5" /> : <Square className="w-4.5 h-4.5" />}
                  </div>
                  <span className={`text-[13px] font-medium ${checks[item.id] ? "line-through opacity-60" : ""}`}>
                    {item.text}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right col — bank freeze */}
        <motion.div
          className="card-surface p-6 h-fit"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26, duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="text-[15px] font-black text-[#0F172A] mb-1">Bank Freeze Protocols</h3>
          <p className="text-[12px] text-[#64748B] font-medium mb-5">Select your bank for emergency freeze steps.</p>

          <div className="flex flex-col gap-2">
            {banks.map((bank, i) => (
              <motion.div
                key={bank.id}
                className="rounded-[12px] border border-[#E5E7EB] bg-[#F8FAFC] overflow-hidden"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36 + i * 0.06 }}
              >
                <button
                  onClick={() => setExpanded(expandedBank === bank.id ? null : bank.id)}
                  className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-[#F1F5F9] transition-colors"
                  data-testid={`btn-bank-${bank.id}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black tracking-[0.08em] uppercase px-2 py-0.5 rounded-md bg-white border border-[#E5E7EB] text-[#64748B]">{bank.name}</span>
                    <span className="text-[13px] font-semibold text-[#0F172A]">{bank.full}</span>
                  </div>
                  {expandedBank === bank.id
                    ? <ChevronUp className="w-4 h-4 text-[#94A3B8]" />
                    : <ChevronDown className="w-4 h-4 text-[#94A3B8]" />}
                </button>

                <AnimatePresence>
                  {expandedBank === bank.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 pt-3 border-t border-[#E5E7EB] flex flex-col gap-3">
                        <a
                          href={`tel:${bank.phone}`}
                          className="flex items-center gap-3 bg-red-50 border border-red-100 px-4 py-2.5 rounded-[10px] hover:bg-red-100 transition-colors"
                        >
                          <PhoneCall className="w-4 h-4 text-red-600 shrink-0" />
                          <span className="font-mono font-black text-[17px] text-red-800">{bank.phone}</span>
                        </a>
                        <ul className="flex flex-col gap-1.5">
                          {bank.steps.map((s, j) => (
                            <li key={j} className="flex items-start gap-2.5 text-[12px] text-[#64748B] font-medium leading-relaxed">
                              <span className="shrink-0 w-4 h-4 rounded-full bg-[#E5E7EB] flex items-center justify-center text-[9px] font-bold text-[#94A3B8] mt-0.5">{j + 1}</span>
                              {s}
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
