import React, { useState } from "react";
import { Home as HomeIcon, Activity, AlertOctagon, Shield } from "lucide-react";
import { Home } from "@/pages/Home";
import { ScanResult } from "@/pages/ScanResult";
import { GoldenHour } from "@/pages/GoldenHour";
import { Sentinel } from "@/pages/Sentinel";

type ViewState = 'home' | 'scan' | 'emergency' | 'sentinel';

function App() {
  const [view, setView] = useState<ViewState>('home');
  const [scanData, setScanData] = useState<{text: string, hasImage: boolean} | null>(null);

  const handleScan = (text: string, hasImage: boolean) => {
    setScanData({ text, hasImage });
    setView('scan');
    window.scrollTo(0,0);
  };

  const handleNav = (v: ViewState) => {
    setView(v);
    window.scrollTo(0,0);
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground flex flex-col font-sans selection:bg-primary/30">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full glass-card border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <button 
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/50">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <span className="font-black text-xl tracking-tighter uppercase">
            Checkmate <span className="text-primary">AI</span>
          </span>
        </button>

        <nav className="flex items-center gap-1 md:gap-4">
          <NavButton 
            active={view === 'home' || view === 'scan'} 
            onClick={() => handleNav('home')}
            icon={HomeIcon}
            label="Scanner"
          />
          <NavButton 
            active={view === 'sentinel'} 
            onClick={() => handleNav('sentinel')}
            icon={Activity}
            label="Live Feed"
          />
          <NavButton 
            active={view === 'emergency'} 
            onClick={() => handleNav('emergency')}
            icon={AlertOctagon}
            label="Emergency"
            danger
          />
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full relative">
        {view === 'home' && <Home onScan={handleScan} />}
        {view === 'scan' && scanData && (
          <ScanResult 
            text={scanData.text} 
            hasImage={scanData.hasImage} 
            onReset={() => handleNav('home')}
            onGoToGoldenHour={() => handleNav('emergency')}
          />
        )}
        {view === 'emergency' && <GoldenHour />}
        {view === 'sentinel' && <Sentinel />}
      </main>

    </div>
  );
}

function NavButton({ active, onClick, icon: Icon, label, danger }: { active: boolean, onClick: () => void, icon: any, label: string, danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg font-bold text-sm tracking-wide transition-all border ${
        active 
          ? (danger ? 'bg-destructive/20 text-destructive border-destructive/50' : 'bg-primary/20 text-primary border-primary/50') 
          : 'bg-transparent text-muted-foreground border-transparent hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon className="w-4 h-4" />
      <span className="hidden md:inline">{label}</span>
    </button>
  );
}

export default App;
