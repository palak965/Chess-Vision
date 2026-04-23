import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, ShieldAlert, MapPin, TrendingUp } from "lucide-react";

const CATS = ["ALL", "UPI", "JOBS", "KYC", "ELECTRICITY", "LOTTERY"];

const SCAMS = [
  { id: 1,  type: "UPI",         title: "Collect Request Trap",         desc: "Fraudsters send UPI collect requests posing as 'Payment Received'. Victims enter PIN thinking they receive money.",  loc: "Mumbai, MH",    reports: 1247, severity: "critical", delta: "+23%" },
  { id: 2,  type: "JOBS",        title: "WhatsApp Tasks Scam",           desc: "Offers to pay for liking YouTube videos. Requires initial deposit which is then stolen.",                               loc: "Indore, MP",    reports: 892,  severity: "high",     delta: "+18%" },
  { id: 3,  type: "KYC",         title: "Fake HDFC Pan Link",            desc: "SMS claiming account suspended. Links to phishing site stealing login credentials and card details.",                   loc: "Delhi, DL",     reports: 2104, severity: "critical", delta: "+41%" },
  { id: 4,  type: "ELECTRICITY", title: "Disconnection Threat SMS",      desc: "Message claiming power will be cut tonight. Directs victim to fake bill payment portal.",                              loc: "Pune, MH",      reports: 653,  severity: "high",     delta: "+12%" },
  { id: 5,  type: "LOTTERY",     title: "KBC WhatsApp Audio",            desc: "Audio message claiming user won ₹25 Lakhs. Requests processing fee before releasing prize.",                           loc: "Patna, BR",     reports: 412,  severity: "medium",   delta: "+5%" },
  { id: 6,  type: "UPI",         title: "Customer Care Screen Share",    desc: "Fake Google helpline numbers. Fraudsters request AnyDesk access to mirror screen and steal OTP.",                     loc: "Bengaluru, KA", reports: 1530, severity: "critical", delta: "+38%" },
  { id: 7,  type: "JOBS",        title: "Data Entry Registration Fee",   desc: "Fake company charges ₹1000-2000 registration fee for work-from-home copy-paste data entry.",                          loc: "Lucknow, UP",   reports: 745,  severity: "high",     delta: "+9%" },
  { id: 8,  type: "KYC",         title: "SBI Rewards Points Scam",       desc: "SMS claiming reward points will expire. Link asks for debit card number, CVV, and OTP.",                              loc: "Chennai, TN",   reports: 980,  severity: "high",     delta: "+16%" },
  { id: 9,  type: "UPI",         title: "QR Code Refund Fraud",          desc: "Sellers asked to scan QR code to 'receive' payment. Scanning initiates a debit instead of credit.",                  loc: "Jaipur, RJ",    reports: 634,  severity: "high",     delta: "+27%" },
  { id: 10, type: "JOBS",        title: "Overseas Work Permit Scam",     desc: "Fake agency collects visa processing fee. Documents are forged. No job exists abroad.",                               loc: "Hyderabad, TS", reports: 318,  severity: "medium",   delta: "+7%" },
];

const CAT_STYLE: Record<string, { text: string; bg: string; border: string }> = {
  UPI:         { text: "text-blue-700",   bg: "bg-blue-50",    border: "border-blue-200" },
  JOBS:        { text: "text-violet-700", bg: "bg-violet-50",  border: "border-violet-200" },
  KYC:         { text: "text-amber-700",  bg: "bg-amber-50",   border: "border-amber-200" },
  ELECTRICITY: { text: "text-emerald-700",bg: "bg-emerald-50", border: "border-emerald-200" },
  LOTTERY:     { text: "text-pink-700",   bg: "bg-pink-50",    border: "border-pink-200" },
};

const SEV: Record<string, { label: string; cls: string }> = {
  critical: { label: "CRITICAL", cls: "badge-danger" },
  high:     { label: "HIGH",     cls: "badge-warning" },
  medium:   { label: "MEDIUM",   cls: "badge-info" },
  low:      { label: "LOW",      cls: "badge-success" },
};

export function Sentinel() {
  const [filter, setFilter] = useState("ALL");
  const filtered = filter === "ALL" ? SCAMS : SCAMS.filter((s) => s.type === filter);

  return (
    <div className="max-w-[860px] mx-auto px-5 py-10 flex flex-col gap-8">

      {/* Header */}
      <motion.div
        className="flex flex-col md:flex-row items-start md:items-end justify-between gap-5"
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black tracking-[0.14em] uppercase bg-red-50 text-red-700 border border-red-100">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Live
            </span>
            <span className="text-[12px] text-[#94A3B8] font-medium">Updated every 60 seconds</span>
          </div>
          <h1 className="flex items-center gap-2.5 text-[26px] font-black tracking-[-0.02em] text-[#0F172A]">
            <Activity className="w-5.5 h-5.5 text-blue-500" />
            Sentinel Feed
          </h1>
          <p className="text-[13px] text-[#64748B] font-medium mt-0.5">{SCAMS.length} active scam alerts across India</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-1.5">
          {CATS.map((c) => (
            <motion.button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold tracking-[0.06em] uppercase transition-all border ${
                filter === c
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white text-[#64748B] border-[#E5E7EB] hover:border-blue-200 hover:text-blue-700 hover:bg-blue-50"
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
          {filtered.map((s, i) => {
            const cat = CAT_STYLE[s.type] || { text: "text-[#64748B]", bg: "bg-[#F8FAFC]", border: "border-[#E5E7EB]" };
            const sev = SEV[s.severity];
            return (
              <motion.div
                key={s.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                transition={{ delay: i * 0.035, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="card-surface p-5 flex flex-col gap-4 hover:shadow-md hover:border-blue-100 transition-all duration-200 group"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={`px-2.5 py-1 rounded-[7px] text-[10px] font-black tracking-[0.1em] uppercase border ${cat.text} ${cat.bg} ${cat.border}`}>
                    {s.type}
                  </span>
                  <span className={`px-2.5 py-1 rounded-[7px] text-[10px] font-black tracking-[0.1em] uppercase ${sev.cls}`}>
                    {sev.label}
                  </span>
                </div>

                <div>
                  <h3 className="text-[15px] font-bold text-[#0F172A] leading-snug mb-1 group-hover:text-blue-700 transition-colors">{s.title}</h3>
                  <p className="text-[12px] text-[#64748B] leading-relaxed font-medium">{s.desc}</p>
                </div>

                <div className="mt-auto pt-3.5 border-t border-[#F1F5F9] flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8] font-medium">
                    <MapPin className="w-3 h-3" />
                    {s.loc}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold text-green-600">{s.delta}</span>
                    <div className={`flex items-center gap-1.5 text-[11px] font-bold ${s.severity === "critical" ? "text-red-600" : s.severity === "high" ? "text-amber-600" : "text-blue-500"}`}>
                      <TrendingUp className="w-3 h-3" />
                      {s.reports.toLocaleString()} today
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <motion.div className="py-20 text-center text-[#94A3B8] font-medium text-[14px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          No alerts found for this category.
        </motion.div>
      )}
    </div>
  );
}
