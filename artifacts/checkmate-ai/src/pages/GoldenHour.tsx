import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PhoneCall, CheckSquare, Square,
  ChevronDown, ChevronUp, Lock, ExternalLink, Clock, ShieldAlert,
  ShieldCheck, Send, CheckCircle, AlertTriangle, Copy, Check
} from "lucide-react";

export function GoldenHour() {
  const [timeLeft, setTimeLeft]       = useState(60 * 60);
  const [checks, setChecks]           = useState<Record<string, boolean>>({});
  const [expandedBank, setExpanded]   = useState<string | null>(null);
  const [evidenceSubmitted, setEvidenceSubmitted] = useState(false);
  const [contactedBanks, setContactedBanks]       = useState<Record<string, boolean>>({});
  const [copiedBank, setCopiedBank]               = useState<string | null>(null);

  useEffect(() => {
    const t = setInterval(() => setTimeLeft((p) => Math.max(0, p - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  const elapsed    = 3600 - timeLeft;
  const elapsedPct = Math.round((elapsed / 3600) * 100);

  const checklist = [
    { id: "receipt", text: "Screenshot the transaction receipt" },
    { id: "upi",     text: "Note the fraudster's UPI ID / phone number" },
    { id: "chat",    text: "Save all chat messages / call logs" },
    { id: "time",    text: "Note the exact time of transaction" },
    { id: "docs",    text: "Collect any documents shared by fraudster" },
  ];

  const banks = [
    {
      id: "sbi", name: "SBI", full: "State Bank of India", phone: "1800 11 1109",
      steps: ["Call helpline immediately", "Press 1 for unauthorized transactions", "Provide account number and transaction details"],
    },
    {
      id: "hdfc", name: "HDFC", full: "HDFC Bank", phone: "1800 202 6161",
      steps: ["Call from registered mobile number", "Select language, report fraudulent UPI transaction", "Request emergency account freeze"],
    },
    {
      id: "icici", name: "ICICI", full: "ICICI Bank", phone: "1800 2662",
      steps: ["Call immediately, select fraud reporting option", "Provide transaction ID and fraudster's UPI handle"],
    },
    {
      id: "axis", name: "Axis", full: "Axis Bank", phone: "1860 419 5555",
      steps: ["Use emergency services option to block account", "Report the fraudulent UPI ID to the bank"],
    },
  ];

  const checkedCount  = Object.values(checks).filter(Boolean).length;
  const allChecked    = checkedCount === checklist.length;
  const contactedCount = Object.values(contactedBanks).filter(Boolean).length;

  const copyPhone = (bankId: string, phone: string) => {
    navigator.clipboard.writeText(phone).then(() => {
      setCopiedBank(bankId);
      setTimeout(() => setCopiedBank(null), 2000);
    });
  };

  const handleSecureEvidence = () => {
    if (checkedCount === 0) return;
    setEvidenceSubmitted(true);
  };

  const handleBankContacted = (bankId: string) => {
    setContactedBanks((p) => ({ ...p, [bankId]: true }));
    setExpanded(null);
  };

  return (
    <div className="max-w-[860px] mx-auto px-5 py-10 flex flex-col gap-6">

      {/* ── Alert banner ── */}
      <motion.div
        className="rounded-[16px] border-2 border-red-200 bg-red-50 p-6 flex flex-col md:flex-row items-center justify-between gap-5"
        initial={{ opacity: 0, y: -14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5 text-red-700" />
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
          <span className={`text-[38px] font-black font-mono tabular-nums leading-none tracking-[-0.03em] ${timeLeft < 600 ? "text-red-700" : "text-[#0F172A]"}`}>
            {fmt(timeLeft)}
          </span>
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

        {/* ── Left col ── */}
        <div className="flex flex-col gap-5">

          {/* 1930 call card */}
          <motion.div
            className="card-surface p-6 flex flex-col gap-5"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <h2 className="text-[17px] font-black text-[#0F172A] tracking-[-0.01em]">National Cyber Crime Helpline</h2>
              <p className="text-[12px] text-[#64748B] font-medium mt-1">Call immediately — agents can help freeze transactions in real time.</p>
            </div>
            <a
              href="tel:1930"
              className="w-full py-5 rounded-[12px] bg-red-700 hover:bg-red-800 text-white font-black text-[38px] tracking-[0.06em] flex items-center justify-center gap-4 transition-all shadow-sm"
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

          {/* Evidence Vault */}
          <motion.div
            className="card-surface p-6 flex flex-col gap-4"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-[15px] font-black text-[#0F172A]">
                <Lock className="w-4 h-4 text-blue-500" />
                Evidence Vault
              </h3>
              <span className="text-[11px] font-bold text-[#94A3B8] tabular-nums">{checkedCount}/{checklist.length}</span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 bg-[#F1F5F9] rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${allChecked ? "bg-green-500" : "bg-blue-500"}`}
                animate={{ width: `${(checkedCount / checklist.length) * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </div>

            {/* Checklist items */}
            <AnimatePresence>
              {!evidenceSubmitted ? (
                <motion.div key="checklist" className="flex flex-col gap-2">
                  {checklist.map((item, i) => (
                    <motion.button
                      key={item.id}
                      onClick={() => setChecks((p) => ({ ...p, [item.id]: !p[item.id] }))}
                      className={`flex items-center gap-3 px-4 py-3 rounded-[10px] border text-left transition-all duration-200 ${
                        checks[item.id]
                          ? "bg-blue-50 border-blue-200 text-blue-800"
                          : "bg-[#F8FAFC] border-[#E5E7EB] text-[#64748B] hover:border-blue-200 hover:bg-blue-50/50"
                      }`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.28 + i * 0.05 }}
                      whileTap={{ scale: 0.985 }}
                      data-testid={`check-${item.id}`}
                    >
                      <div className={`shrink-0 ${checks[item.id] ? "text-blue-500" : "text-[#CBD5E1]"}`}>
                        {checks[item.id]
                          ? <CheckSquare className="w-4.5 h-4.5" />
                          : <Square className="w-4.5 h-4.5" />}
                      </div>
                      <span className={`text-[13px] font-medium ${checks[item.id] ? "line-through opacity-60" : ""}`}>
                        {item.text}
                      </span>
                    </motion.button>
                  ))}

                  {/* Secure Evidence button */}
                  <motion.button
                    onClick={handleSecureEvidence}
                    disabled={checkedCount === 0}
                    className={`mt-2 w-full py-3 rounded-[10px] flex items-center justify-center gap-2 text-[13px] font-bold transition-all duration-200 ${
                      checkedCount === 0
                        ? "bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed"
                        : allChecked
                        ? "bg-green-600 hover:bg-green-700 text-white shadow-sm"
                        : "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                    }`}
                    whileTap={checkedCount > 0 ? { scale: 0.985 } : {}}
                    data-testid="btn-secure-evidence"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {allChecked ? "Submit & Secure All Evidence" : `Secure ${checkedCount} Item${checkedCount !== 1 ? "s" : ""} Collected`}
                  </motion.button>

                  {checkedCount === 0 && (
                    <p className="text-center text-[11px] text-[#94A3B8] font-medium">
                      Check off at least one item to enable submission
                    </p>
                  )}
                </motion.div>
              ) : (
                /* Submitted success state */
                <motion.div
                  key="submitted"
                  className="flex flex-col items-center gap-4 py-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="w-14 h-14 rounded-full bg-green-100 border border-green-200 flex items-center justify-center">
                    <ShieldCheck className="w-7 h-7 text-green-600" />
                  </div>
                  <div className="text-center">
                    <p className="text-[15px] font-black text-green-700">Evidence Secured</p>
                    <p className="text-[12px] text-[#64748B] font-medium mt-1">
                      {checkedCount} item{checkedCount !== 1 ? "s" : ""} logged and secured for your FIR
                    </p>
                  </div>
                  <div className="w-full px-4 py-3 bg-green-50 border border-green-100 rounded-[10px] text-[12px] text-green-700 font-medium text-center">
                    Reference: EV-{Date.now().toString().slice(-8).toUpperCase()}
                  </div>
                  <button
                    onClick={() => { setEvidenceSubmitted(false); setChecks({}); }}
                    className="text-[12px] text-[#94A3B8] hover:text-[#64748B] font-medium transition-colors underline underline-offset-2"
                  >
                    Reset and re-check
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ── Right col — Bank Freeze ── */}
        <motion.div
          className="card-surface p-6 h-fit flex flex-col gap-4"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26, duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <h3 className="text-[15px] font-black text-[#0F172A]">Bank Freeze Protocols</h3>
            <p className="text-[12px] text-[#64748B] font-medium mt-0.5">Select your bank, call, then confirm contact below.</p>
          </div>

          {/* Contacted count pill */}
          {contactedCount > 0 && (
            <motion.div
              className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-100 rounded-lg"
              initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
            >
              <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
              <span className="text-[12px] font-semibold text-green-700">
                {contactedCount} bank{contactedCount !== 1 ? "s" : ""} contacted — freeze request initiated
              </span>
            </motion.div>
          )}

          <div className="flex flex-col gap-2">
            {banks.map((bank, i) => {
              const isContacted = contactedBanks[bank.id];
              const isOpen = expandedBank === bank.id;

              return (
                <motion.div
                  key={bank.id}
                  className={`rounded-[12px] border overflow-hidden transition-colors ${
                    isContacted
                      ? "border-green-200 bg-green-50"
                      : "border-[#E5E7EB] bg-[#F8FAFC]"
                  }`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.36 + i * 0.06 }}
                >
                  <button
                    onClick={() => !isContacted && setExpanded(isOpen ? null : bank.id)}
                    className={`w-full flex items-center justify-between px-5 py-3.5 transition-colors ${
                      isContacted ? "cursor-default" : "hover:bg-[#F1F5F9]"
                    }`}
                    data-testid={`btn-bank-${bank.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-black tracking-[0.08em] uppercase px-2 py-0.5 rounded-md border ${
                        isContacted
                          ? "bg-green-100 border-green-200 text-green-700"
                          : "bg-white border-[#E5E7EB] text-[#64748B]"
                      }`}>
                        {bank.name}
                      </span>
                      <span className="text-[13px] font-semibold text-[#0F172A]">{bank.full}</span>
                    </div>
                    {isContacted ? (
                      <CheckCircle className="w-4.5 h-4.5 text-green-600 shrink-0" />
                    ) : isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#94A3B8]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#94A3B8]" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && !isContacted && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 pt-3 border-t border-[#E5E7EB] flex flex-col gap-3">
                          {/* Phone number row */}
                          <div className="flex items-center gap-2">
                            <a
                              href={`tel:${bank.phone}`}
                              className="flex-1 flex items-center gap-3 bg-red-50 border border-red-100 px-4 py-2.5 rounded-[10px] hover:bg-red-100 transition-colors"
                            >
                              <PhoneCall className="w-4 h-4 text-red-600 shrink-0" />
                              <span className="font-mono font-black text-[17px] text-red-800">{bank.phone}</span>
                            </a>
                            <button
                              onClick={() => copyPhone(bank.id, bank.phone)}
                              className="w-9 h-9 rounded-[10px] border border-[#E5E7EB] bg-white hover:bg-[#F1F5F9] flex items-center justify-center transition-colors shrink-0"
                              title="Copy number"
                            >
                              {copiedBank === bank.id
                                ? <Check className="w-3.5 h-3.5 text-green-600" />
                                : <Copy className="w-3.5 h-3.5 text-[#94A3B8]" />}
                            </button>
                          </div>

                          {/* Steps */}
                          <ul className="flex flex-col gap-1.5">
                            {bank.steps.map((s, j) => (
                              <li key={j} className="flex items-start gap-2.5 text-[12px] text-[#64748B] font-medium leading-relaxed">
                                <span className="shrink-0 w-4 h-4 rounded-full bg-[#E5E7EB] flex items-center justify-center text-[9px] font-bold text-[#94A3B8] mt-0.5">{j + 1}</span>
                                {s}
                              </li>
                            ))}
                          </ul>

                          {/* Confirm contacted button */}
                          <button
                            onClick={() => handleBankContacted(bank.id)}
                            className="w-full py-2.5 rounded-[10px] bg-green-600 hover:bg-green-700 text-white text-[13px] font-bold flex items-center justify-center gap-2 transition-colors shadow-sm mt-1"
                            data-testid={`btn-confirm-bank-${bank.id}`}
                          >
                            <CheckCircle className="w-4 h-4" />
                            I've Called — Mark Freeze Request as Sent
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom summary when all done */}
          {contactedCount === banks.length && (
            <motion.div
              className="flex items-start gap-3 px-4 py-3.5 bg-green-50 border border-green-200 rounded-[12px]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <ShieldCheck className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-[13px] font-bold text-green-800">All banks contacted</p>
                <p className="text-[12px] text-green-700 font-medium mt-0.5">
                  Freeze requests sent to all {banks.length} banks. Now file your FIR at cybercrime.gov.in.
                </p>
              </div>
            </motion.div>
          )}

          {/* Warning if no bank contacted yet */}
          {contactedCount === 0 && (
            <div className="flex items-start gap-2.5 px-3.5 py-3 bg-amber-50 border border-amber-100 rounded-[10px]">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-[12px] text-amber-700 font-medium leading-relaxed">
                Call your bank now. Every minute counts — most banks can reverse UPI fraud only within 60 minutes.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
