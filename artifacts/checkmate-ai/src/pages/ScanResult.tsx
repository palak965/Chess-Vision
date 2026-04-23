import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Shield, Crosshair, Database, AlertTriangle, ShieldCheck, FileSearch, ArrowRight, XCircle, PhoneCall, Link as LinkIcon, Camera, AlertCircle } from "lucide-react";
import { TrustMeter } from "@/components/TrustMeter";
import { analyzeFraud, FraudAnalysisResult } from "@/lib/fraudAnalysis";

type ScanResultProps = {
  text: string;
  hasImage: boolean;
  onReset: () => void;
  onGoToGoldenHour: () => void;
};

export function ScanResult({ text, hasImage, onReset, onGoToGoldenHour }: ScanResultProps) {
  const [isScanning, setIsScanning] = useState(true);
  const [scanStep, setScanStep] = useState(0);
  const [result, setResult] = useState<FraudAnalysisResult | null>(null);

  useEffect(() => {
    // Simulate scan steps
    const steps = [
      setTimeout(() => setScanStep(1), 800),
      setTimeout(() => setScanStep(2), 1600),
      setTimeout(() => setScanStep(3), 2400),
    ];

    // Finish scan
    const finish = setTimeout(() => {
      setResult(analyzeFraud(text, hasImage));
      setIsScanning(false);
    }, 3000);

    return () => {
      steps.forEach(clearTimeout);
      clearTimeout(finish);
    };
  }, [text, hasImage]);

  if (isScanning) {
    return (
      <div className="w-full max-w-4xl mx-auto min-h-[70vh] flex flex-col items-center justify-center relative">
        <div className="absolute inset-0 cyber-grid opacity-30 animate-pulse pointer-events-none" />
        
        <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
          <div className="absolute inset-4 rounded-full border border-primary/40" />
          <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin" style={{ animationDuration: '3s' }} />
          <div className="absolute inset-0 rounded-full border-r-2 border-primary animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
          
          {/* Radar effect */}
          <div className="absolute inset-0 rounded-full bg-primary/20 animate-radar-pulse" />
          
          {/* Scanline */}
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <div className="w-full h-1 bg-primary animate-scanline glow-effect" />
          </div>
          
          <Shield className="w-16 h-16 text-primary z-10 drop-shadow-[0_0_15px_rgba(0,212,255,0.8)]" />
        </div>

        <h2 className="text-3xl font-bold tracking-widest text-primary animate-pulse mb-8 uppercase">
          Scanning for Fraud Patterns
        </h2>

        <div className="flex flex-col gap-4 w-full max-w-md">
          <ScanStep active={scanStep >= 1} text="Analyzing linguistic patterns..." icon={FileSearch} />
          <ScanStep active={scanStep >= 2} text="Checking UPI red flags..." icon={Crosshair} />
          <ScanStep active={scanStep >= 3} text="Cross-referencing scam database..." icon={Database} />
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="w-full max-w-5xl mx-auto py-12 px-6 flex flex-col gap-10">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black tracking-tighter">DIAGNOSTIC REPORT</h2>
        <button 
          onClick={onReset}
          className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 font-medium text-sm transition-colors border border-white/10"
          data-testid="btn-scan-new"
        >
          New Scan
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Trust Meter */}
        <motion.div 
          className="glass-card rounded-3xl border border-white/10 p-8 flex flex-col items-center justify-center lg:col-span-1"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <TrustMeter score={result.score} />
        </motion.div>

        {/* Right Column: Details */}
        <motion.div 
          className="lg:col-span-2 flex flex-col gap-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Forensic Reasons */}
          <div className="glass-card rounded-3xl border border-white/10 p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <Crosshair className="w-6 h-6 text-primary" />
              Forensic Analysis
            </h3>
            <ul className="flex flex-col gap-4">
              {result.reasons.map((reason, i) => (
                <motion.li 
                  key={i} 
                  className="flex items-start gap-3 p-4 rounded-xl bg-black/40 border border-white/5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                >
                  {result.riskLevel === 'high' ? (
                    <XCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  ) : result.riskLevel === 'suspicious' ? (
                    <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  ) : (
                    <ShieldCheck className="w-5 h-5 text-[#00ff88] shrink-0 mt-0.5" />
                  )}
                  <span className="text-white/90">{reason}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Action Plan */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ActionCard 
              step={1} 
              title="Block & Report" 
              desc="Block sender and report on payment app"
              icon={AlertTriangle}
              delay={0.8}
            />
            <ActionCard 
              step={2} 
              title="Preserve Evidence" 
              desc="Screenshot everything, note IDs"
              icon={Camera}
              delay={0.9}
            />
            <ActionCard 
              step={3} 
              title="File FIR" 
              desc="Report to cybercrime.gov.in"
              icon={Shield}
              delay={1.0}
            />
          </div>
          
          {result.riskLevel !== 'low' && (
             <motion.button
              onClick={onGoToGoldenHour}
              className="w-full py-5 rounded-2xl bg-destructive text-destructive-foreground font-black text-xl tracking-widest hover:bg-destructive/90 transition-all glow-effect-danger flex items-center justify-center gap-3 mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              data-testid="btn-golden-hour"
             >
               <PhoneCall className="w-6 h-6 animate-pulse" />
               ENTER GOLDEN HOUR PORTAL
               <ArrowRight className="w-6 h-6" />
             </motion.button>
          )}

        </motion.div>
      </div>
    </div>
  );
}

function ScanStep({ active, text, icon: Icon }: { active: boolean; text: string; icon: any }) {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-500 ${active ? 'bg-primary/10 border-primary/30 text-primary' : 'bg-black/40 border-white/5 text-muted-foreground'}`}>
      <div className={`p-2 rounded-full ${active ? 'bg-primary/20' : 'bg-white/5'}`}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="font-mono text-sm flex-1">{text}</span>
      {active && (
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }}
          className="w-2 h-2 rounded-full bg-primary"
        />
      )}
    </div>
  );
}

function ActionCard({ step, title, desc, icon: Icon, delay }: { step: number, title: string, desc: string, icon: any, delay: number }) {
  return (
    <motion.div 
      className="glass-card rounded-2xl p-5 border border-white/10 flex flex-col gap-3 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Icon className="w-16 h-16" />
      </div>
      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">
        {step}
      </div>
      <div>
        <h4 className="font-bold text-lg">{title}</h4>
        <p className="text-sm text-muted-foreground mt-1">{desc}</p>
      </div>
    </motion.div>
  );
}
