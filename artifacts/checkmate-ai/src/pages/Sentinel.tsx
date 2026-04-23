import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, ShieldAlert, MapPin, TrendingUp, Filter } from "lucide-react";

const CATEGORIES = ["ALL", "UPI", "JOBS", "KYC", "ELECTRICITY", "LOTTERY"];

const MOCK_SCAMS = [
  { id: 1, type: "UPI", title: "Collect Request Trap", desc: "Fraudsters send UPI collect requests posing as 'Payment Received'. Victims enter PIN thinking they receive money.", loc: "Mumbai, MH", reports: 1247, severity: "critical", delta: "+23%" },
  { id: 2, type: "JOBS", title: "WhatsApp Tasks Scam", desc: "Offers to pay for liking YouTube videos. Requires initial deposit which is then stolen.", loc: "Indore, MP", reports: 892, severity: "high", delta: "+18%" },
  { id: 3, type: "KYC", title: "Fake HDFC Pan Link", desc: "SMS claiming account suspended. Links to phishing site stealing login credentials and card details.", loc: "Delhi, DL", reports: 2104, severity: "critical", delta: "+41%" },
  { id: 4, type: "ELECTRICITY", title: "Disconnection Threat SMS", desc: "Message claiming power will be cut tonight. Directs victim to fake bill payment portal.", loc: "Pune, MH", reports: 653, severity: "high", delta: "+12%" },
  { id: 5, type: "LOTTERY", title: "KBC WhatsApp Audio", desc: "Audio message claiming user won ₹25 Lakhs lottery. Requests processing fee before releasing prize.", loc: "Patna, BR", reports: 412, severity: "medium", delta: "+5%" },
  { id: 6, type: "UPI", title: "Customer Care Screen Share", desc: "Fake Google helpline numbers. Fraudsters request AnyDesk access to mirror screen and steal OTP.", loc: "Bengaluru, KA", reports: 1530, severity: "critical", delta: "+38%" },
  { id: 7, type: "JOBS", title: "Data Entry Registration Fee", desc: "Fake company charges ₹1000-2000 registration fee for basic work-from-home copy-paste data entry jobs.", loc: "Lucknow, UP", reports: 745, severity: "high", delta: "+9%" },
  { id: 8, type: "KYC", title: "SBI Rewards Points Scam", desc: "SMS claiming reward points will expire. Link asks for debit card number, CVV and OTP.", loc: "Chennai, TN", reports: 980, severity: "high", delta: "+16%" },
  { id: 9, type: "UPI", title: "QR Code Refund Fraud", desc: "Sellers asked to scan QR code to receive payment. Scanning initiates a debit instead of credit.", loc: "Jaipur, RJ", reports: 634, severity: "high", delta: "+27%" },
  { id: 10, type: "JOBS", title: "Overseas Work Permit Scam", desc: "Fake agency collects visa processing fee. Documents are forged. No job exists abroad.", loc: "Hyderabad, TS", reports: 318, severity: "medium", delta: "+7%" },
];

const CAT_COLORS: Record<string, { text: string; bg: string; border: string; dot: string }> = {
  UPI: { text: "text-cyan-400", bg: "bg-cyan-400/8", border: "border-cyan-400/20", dot: "#22d3ee" },
  JOBS: { text: "text-violet-400", bg: "bg-violet-400/8", border: "border-violet-400/20", dot: "#a78bfa" },
  KYC: { text: "text-amber-400", bg: "bg-amber-400/8", border: "border-amber-400/20", dot: "#fbbf24" },
  ELECTRICITY: { text: "text-emerald-400", bg: "bg-emerald-400/8", border: "border-emerald-400/20", dot: "#34d399" },
  LOTTERY: { text: "text-pink-400", bg: "bg-pink-400/8", border: "border-pink-400/20", dot: "#f472b6" },
};

const SEVERITY_CONFIG: Record<string, { label: string; color: string }> = {
  critical: { label: "CRITICAL", color: "#ff2d55" },
  high: { label: "HIGH", color: "#ffb800" },
  medium: { label: "MEDIUM", color: "#00d4ff" },
  low: { label: "LOW", color: "#00ff88" },
};

export function Sentinel() {
  const [filter, setFilter] = useState("ALL");
  const filtered = filter === "ALL" ? MOCK_SCAMS : MOCK_SCAMS.filter((s) => s.type === filter);

  return (
    <div className="w-full max-w-[860px] mx-auto py-10 px-5 flex flex-col gap-8">

      {/* Header */}
      <motion.div
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
            <span className="text-[11px] font-black tracking-[0.2em] uppercase text-white/30">Live Intelligence</span>
          </div>
          <h1 className="flex items-center gap-3 text-[26px] font-black tracking-[-0.02em]">
            <Activity className="w-6 h-6 text-primary" />
            Sentinel Feed
          </h1>
          <p className="text-[13px] text-white/35 font-medium">
            {MOCK_SCAMS.length} active scam alerts — updated every 60 seconds
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((c) => (
            <motion.button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[0.1em] uppercase transition-all border ${
                filter === c
                  ? "bg-primary/12 text-primary border-primary/30"
                  : "bg-white/[0.04] border-white/[0.07] text-white/40 hover:text-white/65 hover:bg-white/[0.07]"
              }`}
              whileTap={{ scale: 0.94 }}
              data-testid={`filter-${c}`}
            >
              {c}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((scam, i) => {
            const cat = CAT_COLORS[scam.type] || { text: "text-white", bg: "bg-white/8", border: "border-white/20", dot: "#fff" };
            const sev = SEVERITY_CONFIG[scam.severity];
            return (
              <motion.div
                key={scam.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
                transition={{ delay: i * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="gradient-border glass-card rounded-[20px] p-5 flex flex-col gap-4 group hover:border-white/[0.12] transition-all duration-300"
              >
                {/* Top row */}
                <div className="flex items-start justify-between gap-3">
                  <span className={`px-2.5 py-1 rounded-[8px] text-[10px] font-black tracking-[0.15em] uppercase border ${cat.text} ${cat.bg} ${cat.border}`}>
                    {scam.type}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[9px] font-black tracking-[0.15em] uppercase"
                      style={{ color: sev.color }}
                    >
                      {sev.label}
                    </span>
                    <ShieldAlert className="w-4 h-4 shrink-0" style={{ color: sev.color }} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-bold text-[15px] text-white/92 leading-snug group-hover:text-white transition-colors">
                    {scam.title}
                  </h3>
                  <p className="text-[12px] text-white/40 leading-relaxed font-medium">{scam.desc}</p>
                </div>

                {/* Footer */}
                <div className="mt-auto pt-3.5 border-t border-white/[0.05] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-white/30 font-medium">
                    <MapPin className="w-3 h-3" />
                    {scam.loc}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold text-emerald-400">{scam.delta}</span>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold" style={{ color: sev.color }}>
                      <TrendingUp className="w-3 h-3" />
                      {scam.reports.toLocaleString()} today
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <motion.div
          className="py-20 text-center text-white/20 font-medium text-[14px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          No active alerts for this category.
        </motion.div>
      )}
    </div>
  );
}
