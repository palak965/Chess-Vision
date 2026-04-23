import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Activity, AlertOctagon, ScanLine, BarChart2 } from "lucide-react";
import { Home } from "@/pages/Home";
import { ScanResult } from "@/pages/ScanResult";
import { GoldenHour } from "@/pages/GoldenHour";
import { Sentinel } from "@/pages/Sentinel";
import { StatsPortal } from "@/components/StatsPortal";

type View = "home" | "scan" | "emergency" | "sentinel";

const page = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -8,  transition: { duration: 0.2, ease: "easeIn" } },
};

export default function App() {
  const [view, setView]         = useState<View>("home");
  const [scanData, setScanData] = useState<{ text: string; hasImage: boolean } | null>(null);
  const [statsOpen, setStatsOpen] = useState(false);

  const go = (v: View) => {
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScan = (text: string, hasImage: boolean) => {
    setScanData({ text, hasImage });
    go("scan");
  };

  return (
    <div className="min-h-[100dvh] bg-[#F8FAFC] text-[#0F172A] font-sans flex flex-col">

      {/* ── Topnav ── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E5E7EB]">
        <div className="max-w-[960px] mx-auto px-5 h-[58px] flex items-center justify-between">

          {/* Logo */}
          <button
            onClick={() => go("home")}
            className="flex items-center gap-2.5 group"
            data-testid="logo-home"
          >
            <div className="w-8 h-8 rounded-[9px] bg-blue-600 flex items-center justify-center shadow-sm">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="text-[15px] font-black tracking-[-0.02em] text-[#0F172A]">
              Checkmate <span className="text-blue-600">AI</span>
            </span>
          </button>

          {/* Nav */}
          <nav className="flex items-center gap-1">
            <NavBtn active={view === "home" || view === "scan"} onClick={() => go("home")}      icon={ScanLine}     label="Scanner"   testId="nav-scanner" />
            <NavBtn active={view === "sentinel"}                 onClick={() => go("sentinel")}  icon={Activity}     label="Live Feed" testId="nav-sentinel" />
            <NavBtn active={view === "emergency"}                onClick={() => go("emergency")} icon={AlertOctagon} label="Emergency" danger testId="nav-emergency" />

            {/* Stats portal trigger */}
            <div className="ml-1 pl-1 border-l border-[#E5E7EB]">
              <motion.button
                onClick={() => setStatsOpen((o) => !o)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-semibold transition-all duration-150 border ${
                  statsOpen
                    ? "bg-blue-600 text-white border-blue-700 shadow-sm shadow-blue-200"
                    : "text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] border-transparent"
                }`}
                whileTap={{ scale: 0.95 }}
                data-testid="btn-stats-portal"
              >
                <BarChart2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Dashboard</span>
              </motion.button>
            </div>
          </nav>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          {view === "home" && (
            <motion.div key="home" {...page}>
              <Home onScan={handleScan} />
            </motion.div>
          )}
          {view === "scan" && scanData && (
            <motion.div key="scan" {...page}>
              <ScanResult
                text={scanData.text}
                hasImage={scanData.hasImage}
                onReset={() => go("home")}
                onGoToGoldenHour={() => go("emergency")}
              />
            </motion.div>
          )}
          {view === "emergency" && (
            <motion.div key="emergency" {...page}>
              <GoldenHour />
            </motion.div>
          )}
          {view === "sentinel" && (
            <motion.div key="sentinel" {...page}>
              <Sentinel />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* ── Stats Portal overlay ── */}
      <StatsPortal open={statsOpen} onClose={() => setStatsOpen(false)} />
    </div>
  );
}

function NavBtn({
  active, onClick, icon: Icon, label, danger, testId,
}: {
  active: boolean; onClick: () => void; icon: React.ElementType;
  label: string; danger?: boolean; testId?: string;
}) {
  const base = "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-semibold transition-all duration-150 relative";
  const on   = danger
    ? "bg-red-50 text-red-700 border border-red-100"
    : "bg-blue-50 text-blue-700 border border-blue-100";
  const off  = "text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] border border-transparent";

  return (
    <button onClick={onClick} data-testid={testId} className={`${base} ${active ? on : off}`}>
      <Icon className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">{label}</span>
      {active && (
        <motion.div
          layoutId="nav-pill"
          className="absolute inset-0 rounded-lg"
          style={{ background: danger ? "rgba(254,226,226,0.5)" : "rgba(239,246,255,0.5)" }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
        />
      )}
    </button>
  );
}
