import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertOctagon, PhoneCall, CheckSquare, Square, ChevronDown, ChevronUp, Lock } from "lucide-react";

export function GoldenHour() {
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [expandedBank, setExpandedBank] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleCheck = (id: string) => {
    setChecks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const checklist = [
    { id: 'receipt', text: 'Screenshot the transaction receipt' },
    { id: 'upi', text: "Note the fraudster's UPI ID / phone number" },
    { id: 'chat', text: 'Save all chat messages / call logs' },
    { id: 'time', text: 'Note the exact time of transaction' },
    { id: 'docs', text: 'Collect any documents shared by fraudster' },
  ];

  const banks = [
    { id: 'sbi', name: 'SBI (State Bank of India)', phone: '1800 11 1109', steps: ['Call helpline immediately', 'Press 1 for unauthorized transactions', 'Provide account number'] },
    { id: 'hdfc', name: 'HDFC Bank', phone: '1800 202 6161', steps: ['Call helpline from registered number', 'Select language', 'Report fraudulent transaction to block UPI/Card'] },
    { id: 'icici', name: 'ICICI Bank', phone: '1800 2662', steps: ['Call 1800 2662', 'Report fraud immediately to freeze account'] },
    { id: 'axis', name: 'Axis Bank', phone: '1860 419 5555', steps: ['Call helpline', 'Use option for emergency services to block account'] },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-8 px-6 flex flex-col gap-8">
      
      {/* Header Banner */}
      <motion.div 
        className="w-full bg-destructive/10 border-2 border-destructive/50 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="absolute inset-0 bg-destructive/5 animate-pulse" />
        
        <div className="relative z-10 flex items-center gap-4">
          <AlertOctagon className="w-12 h-12 text-destructive shrink-0" />
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-destructive tracking-tighter uppercase">
              ACT WITHIN 60 MINUTES
            </h1>
            <p className="text-destructive-foreground/80 font-medium">
              You may have been scammed. Follow these emergency steps immediately.
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center bg-black/50 px-6 py-3 rounded-xl border border-destructive/30">
          <span className="text-xs uppercase font-bold text-muted-foreground tracking-widest">Golden Hour Expires</span>
          <span className="text-4xl font-mono font-black text-white tabular-nums tracking-tight">
            {formatTime(timeLeft)}
          </span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column */}
        <div className="flex flex-col gap-8">
          
          {/* Cybercrime CTA */}
          <motion.div 
            className="glass-card rounded-3xl border border-white/10 p-8 flex flex-col items-center text-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-full">
              <h2 className="text-xl font-bold mb-2">National Cyber Crime Portal</h2>
              <p className="text-muted-foreground text-sm">Call the emergency helpline or file an FIR online immediately.</p>
            </div>
            
            <a 
              href="tel:1930"
              className="w-full py-6 rounded-2xl bg-destructive text-white font-black text-4xl tracking-widest hover:bg-destructive/90 transition-all glow-effect-danger flex items-center justify-center gap-4"
              data-testid="btn-call-1930"
            >
              <PhoneCall className="w-10 h-10 animate-pulse" />
              1930
            </a>
            
            <a 
              href="#"
              className="text-sm font-medium text-primary hover:underline hover:text-primary/80"
            >
              Or file FIR at cybercrime.gov.in ↗
            </a>
          </motion.div>

          {/* Evidence Vault */}
          <motion.div 
            className="glass-card rounded-3xl border border-white/10 p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <Lock className="w-6 h-6 text-primary" />
              Evidence Vault Checklist
            </h3>
            
            <div className="flex flex-col gap-3">
              {checklist.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${checks[item.id] ? 'bg-primary/10 border-primary/30 text-white' : 'bg-black/40 border-white/5 text-muted-foreground hover:bg-white/5'}`}
                  data-testid={`check-${item.id}`}
                >
                  {checks[item.id] ? (
                    <CheckSquare className="w-6 h-6 text-primary shrink-0" />
                  ) : (
                    <Square className="w-6 h-6 shrink-0 opacity-50" />
                  )}
                  <span className={`font-medium ${checks[item.id] ? '' : ''}`}>{item.text}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Bank Freeze */}
        <motion.div 
          className="glass-card rounded-3xl border border-white/10 p-8 h-fit"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-xl font-bold mb-2">Bank Freeze Protocols</h3>
          <p className="text-muted-foreground text-sm mb-6">Select your bank to view emergency freeze instructions.</p>
          
          <div className="flex flex-col gap-3">
            {banks.map((bank) => (
              <div 
                key={bank.id} 
                className="rounded-xl border border-white/10 bg-black/40 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setExpandedBank(expandedBank === bank.id ? null : bank.id)}
                  className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors"
                  data-testid={`btn-bank-${bank.id}`}
                >
                  <span className="font-bold text-lg">{bank.name}</span>
                  {expandedBank === bank.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
                
                <AnimatePresence>
                  {expandedBank === bank.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 pt-0 border-t border-white/5 flex flex-col gap-4">
                        <div className="flex items-center gap-3 bg-white/5 p-4 rounded-lg">
                          <PhoneCall className="w-5 h-5 text-amber-500" />
                          <span className="font-mono font-bold text-xl">{bank.phone}</span>
                        </div>
                        <ul className="list-disc list-inside space-y-2 pl-2 text-sm text-white/80">
                          {bank.steps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
