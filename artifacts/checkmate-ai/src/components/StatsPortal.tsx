import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, TrendingUp, CheckCircle, Clock, AlertTriangle,
  ShieldAlert, Shield, FileText, Lock, Building2, RefreshCw
} from "lucide-react";

// Requests go through the Vite dev-server proxy → api-server
// BASE_URL = "/checkmate-ai/" → "/checkmate-ai/api" is proxied to localhost:8080/api
const API_BASE = `${import.meta.env.BASE_URL}api`;

interface Stats {
  reports: {
    total: number;
    resolved: number;
    pending: number;
    byRisk: { high: number; moderate: number; low: number };
  };
  scans: {
    total: number;
    byRisk: { high: number; moderate: number; low: number };
  };
  evidenceVaults: number;
  bankFreezes: number;
}

function RiskBar({ value, total, color }: { value: number; total: number; color: string }) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-[#F1F5F9] rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        />
      </div>
      <span className="text-[11px] font-bold text-[#94A3B8] tabular-nums w-7 text-right">{pct}%</span>
    </div>
  );
}

function StatTile({
  icon: Icon, iconColor, iconBg, value, label, sub,
}: {
  icon: React.ElementType; iconColor: string; iconBg: string;
  value: number | string; label: string; sub?: string;
}) {
  return (
    <div className="card-surface p-4 flex flex-col gap-2">
      <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${iconBg}`}>
        <Icon className={`w-4 h-4 ${iconColor}`} />
      </div>
      <div>
        <p className="text-[22px] font-black tracking-[-0.02em] text-[#0F172A] leading-none">{value}</p>
        <p className="text-[11px] font-semibold text-[#64748B] mt-0.5">{label}</p>
        {sub && <p className="text-[10px] text-[#94A3B8] font-medium mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export function StatsPortal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [stats, setStats]     = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(false);

  const fetchStats = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`${API_BASE}/stats`);
      const json = await res.json();
      if (json.success) setStats(json.data);
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) fetchStats();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const r = stats?.reports;
  const s = stats?.scans;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-[#0F172A]/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed top-[70px] right-4 z-[70] w-full max-w-[420px] bg-white rounded-[18px] shadow-xl shadow-slate-200/60 border border-[#E5E7EB] overflow-hidden flex flex-col max-h-[calc(100dvh-90px)]"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#F1F5F9] shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">
                  <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <div>
                  <p className="text-[14px] font-black text-[#0F172A]">Case Dashboard</p>
                  <p className="text-[10px] text-[#94A3B8] font-medium">Live fraud intelligence portal</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={fetchStats}
                  className="w-7 h-7 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] hover:bg-[#F1F5F9] flex items-center justify-center transition-colors"
                  title="Refresh"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-[#64748B] ${loading ? "animate-spin" : ""}`} />
                </button>
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] hover:bg-[#F1F5F9] flex items-center justify-center transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-[#64748B]" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="overflow-y-auto flex-1 p-4 flex flex-col gap-4">
              {loading && !stats && (
                <div className="flex flex-col items-center gap-3 py-12">
                  <div className="w-8 h-8 rounded-full border-2 border-blue-200 border-t-blue-600 animate-spin" />
                  <p className="text-[12px] text-[#94A3B8] font-medium">Fetching live data…</p>
                </div>
              )}

              {error && (
                <div className="flex flex-col items-center gap-2 py-10 text-center">
                  <AlertTriangle className="w-8 h-8 text-amber-400" />
                  <p className="text-[13px] font-semibold text-[#64748B]">Couldn't load stats</p>
                  <button onClick={fetchStats} className="text-[12px] text-blue-600 font-semibold hover:underline">Try again</button>
                </div>
              )}

              {stats && (
                <>
                  {/* Case status overview */}
                  <section>
                    <p className="text-[10px] font-black tracking-[0.1em] uppercase text-[#94A3B8] mb-2.5">Case Status</p>
                    <div className="grid grid-cols-3 gap-2">
                      <StatTile icon={FileText}     iconColor="text-blue-600"  iconBg="bg-blue-50 border-blue-100"  value={r?.total ?? 0}    label="Total Filed" />
                      <StatTile icon={CheckCircle}  iconColor="text-green-600" iconBg="bg-green-50 border-green-100" value={r?.resolved ?? 0}  label="Resolved" />
                      <StatTile icon={Clock}        iconColor="text-amber-600" iconBg="bg-amber-50 border-amber-100" value={r?.pending ?? 0}   label="Pending" />
                    </div>
                  </section>

                  {/* Risk breakdown — reports */}
                  <section className="card-surface p-4 flex flex-col gap-3">
                    <p className="text-[11px] font-black tracking-[0.08em] uppercase text-[#64748B]">Risk Breakdown · Reports</p>
                    <div className="flex flex-col gap-2.5">
                      {[
                        { label: "High Risk",     value: r?.byRisk.high ?? 0,     color: "bg-red-500",   dot: "bg-red-500" },
                        { label: "Moderate Risk", value: r?.byRisk.moderate ?? 0, color: "bg-amber-400", dot: "bg-amber-400" },
                        { label: "Low Risk",      value: r?.byRisk.low ?? 0,      color: "bg-green-500", dot: "bg-green-500" },
                      ].map((item) => (
                        <div key={item.label} className="flex flex-col gap-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${item.dot}`} />
                              <span className="text-[12px] font-semibold text-[#64748B]">{item.label}</span>
                            </div>
                            <span className="text-[12px] font-black text-[#0F172A] tabular-nums">{item.value}</span>
                          </div>
                          <RiskBar value={item.value} total={r?.total ?? 1} color={item.color} />
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Scan stats */}
                  <section className="card-surface p-4 flex flex-col gap-3">
                    <p className="text-[11px] font-black tracking-[0.08em] uppercase text-[#64748B]">Scanner Activity</p>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[12px] font-medium text-[#64748B]">Total Scans Run</span>
                      <span className="text-[18px] font-black text-[#0F172A] tabular-nums">{s?.total ?? 0}</span>
                    </div>
                    <div className="flex flex-col gap-2.5">
                      {[
                        { label: "High Risk",     value: s?.byRisk.high ?? 0,     color: "bg-red-500",   dot: "bg-red-500" },
                        { label: "Moderate Risk", value: s?.byRisk.moderate ?? 0, color: "bg-amber-400", dot: "bg-amber-400" },
                        { label: "Low Risk",      value: s?.byRisk.low ?? 0,      color: "bg-green-500", dot: "bg-green-500" },
                      ].map((item) => (
                        <div key={item.label} className="flex flex-col gap-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${item.dot}`} />
                              <span className="text-[12px] font-semibold text-[#64748B]">{item.label}</span>
                            </div>
                            <span className="text-[12px] font-black text-[#0F172A] tabular-nums">{item.value}</span>
                          </div>
                          <RiskBar value={item.value} total={s?.total ?? 1} color={item.color} />
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Other metrics */}
                  <section>
                    <p className="text-[10px] font-black tracking-[0.1em] uppercase text-[#94A3B8] mb-2.5">Recovery Actions</p>
                    <div className="grid grid-cols-2 gap-2">
                      <StatTile icon={Lock}      iconColor="text-blue-600"  iconBg="bg-blue-50 border-blue-100"  value={stats.evidenceVaults} label="Evidence Vaults"  sub="Secured submissions" />
                      <StatTile icon={Building2} iconColor="text-green-600" iconBg="bg-green-50 border-green-100" value={stats.bankFreezes}    label="Bank Freezes"    sub="Contacts logged" />
                    </div>
                  </section>

                  {/* Resolve rate */}
                  {(r?.total ?? 0) > 0 && (
                    <div className="flex items-center justify-between px-4 py-3 bg-blue-50 border border-blue-100 rounded-[10px]">
                      <div className="flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 text-blue-600" />
                        <span className="text-[12px] font-bold text-blue-700">Resolution Rate</span>
                      </div>
                      <span className="text-[18px] font-black text-blue-700 tabular-nums">
                        {Math.round(((r?.resolved ?? 0) / (r?.total ?? 1)) * 100)}%
                      </span>
                    </div>
                  )}

                  <p className="text-center text-[10px] text-[#CBD5E1] font-medium pb-1">
                    Data refreshed live from the Checkmate database
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
