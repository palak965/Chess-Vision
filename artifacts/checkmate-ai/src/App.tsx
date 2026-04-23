import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Activity, AlertOctagon, Home as HomeIcon } from "lucide-react";
import { Home } from "@/pages/Home";
import { ScanResult } from "@/pages/ScanResult";
import { GoldenHour } from "@/pages/GoldenHour";
import { Sentinel } from "@/pages/Sentinel";

type ViewState = "home" | "scan" | "emergency" | "sentinel";

const pageVariants = {
  initial: { opacity: 0, y: 18, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -12, filter: "blur(3px)", transition: { duration: 0.25, ease: "easeIn" } },
};

function App() {
  const [view, setView] = useState<ViewState>("home");
  const [scanData, setScanData] = useState<{ text: string; hasImage: boolean } | null>(null);

  const handleScan = (text: string, hasImage: boolean) => {
    setScanData({ text, hasImage });
    setView("scan");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNav = (v: ViewState) => {
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground flex flex-col font-sans">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="aurora-blob absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-[0.12]"
          style={{ background: "radial-gradient(circle, rgba(0,212,255,1) 0%, rgba(0,100,160,0.4) 60%, transparent 80%)" }}
        />
        <div
          className="aurora-blob absolute -bottom-48 -right-24 w-[500px] h-[500px] rounded-full opacity-[0.08]"
          style={{ background: "radial-gradient(circle, rgba(0,212,255,0.8) 0%, transparent 70%)", animationDelay: "3s" }}
        />
        {view === "emergency" && (
          <div
            className="aurora-blob absolute top-0 right-0 w-[700px] h-[400px] rounded-full opacity-[0.07]"
            style={{ background: "radial-gradient(circle, rgba(255,45,85,1) 0%, transparent 70%)" }}
          />
        )}
        <div className="absolute inset-0 cyber-grid opacity-[0.35]" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full">
        <div className="glass-card border-b border-white/[0.06] px-5 md:px-8 py-0 flex items-center justify-between h-[60px]">
          <button
            onClick={() => handleNav("home")}
            className="flex items-center gap-2.5 group"
            data-testid="logo-home"
          >
            <div className="relative w-8 h-8 rounded-lg flex items-center justify-center bg-primary/10 border border-primary/25 group-hover:border-primary/50 transition-all duration-300">
              <Shield className="w-4.5 h-4.5 text-primary" />
              <div className="absolute inset-0 rounded-lg bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-black text-[15px] tracking-[0.08em] uppercase">
              Checkmate <span className="text-gradient-cyan">AI</span>
            </span>
          </button>

          <nav className="flex items-center gap-1">
            <NavBtn
              active={view === "home" || view === "scan"}
              onClick={() => handleNav("home")}
              icon={HomeIcon}
              label="Scanner"
              testId="nav-scanner"
            />
            <NavBtn
              active={view === "sentinel"}
              onClick={() => handleNav("sentinel")}
              icon={Activity}
              label="Live Feed"
              testId="nav-sentinel"
            />
            <NavBtn
              active={view === "emergency"}
              onClick={() => handleNav("emergency")}
              icon={AlertOctagon}
              label="Emergency"
              danger
              testId="nav-emergency"
            />
          </nav>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1 w-full relative z-10">
        <AnimatePresence mode="wait">
          {view === "home" && (
            <motion.div key="home" {...pageVariants}>
              <Home onScan={handleScan} />
            </motion.div>
          )}
          {view === "scan" && scanData && (
            <motion.div key="scan" {...pageVariants}>
              <ScanResult
                text={scanData.text}
                hasImage={scanData.hasImage}
                onReset={() => handleNav("home")}
                onGoToGoldenHour={() => handleNav("emergency")}
              />
            </motion.div>
          )}
          {view === "emergency" && (
            <motion.div key="emergency" {...pageVariants}>
              <GoldenHour />
            </motion.div>
          )}
          {view === "sentinel" && (
            <motion.div key="sentinel" {...pageVariants}>
              <Sentinel />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function NavBtn({
  active, onClick, icon: Icon, label, danger, testId
}: {
  active: boolean; onClick: () => void; icon: React.ElementType; label: string; danger?: boolean; testId?: string;
}) {
  const activeClass = danger
    ? "bg-destructive/15 text-destructive border-destructive/30"
    : "bg-primary/12 text-primary border-primary/30";
  const idleClass = "bg-transparent text-muted-foreground border-transparent hover:text-foreground hover:bg-white/[0.05]";

  return (
    <button
      onClick={onClick}
      data-testid={testId}
      className={`relative flex items-center gap-2 px-3 py-1.5 rounded-lg text-[13px] font-semibold tracking-[0.02em] transition-all duration-200 border ${active ? activeClass : idleClass}`}
    >
      <Icon className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">{label}</span>
      {active && (
        <motion.div
          layoutId="nav-indicator"
          className={`absolute inset-0 rounded-lg ${danger ? "bg-destructive/10" : "bg-primary/8"}`}
          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
        />
      )}
    </button>
  );
}

export default App;
