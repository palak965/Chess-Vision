import React, { useState } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldAlert, MapPin, TrendingUp, Filter } from "lucide-react";

const CATEGORIES = ["ALL", "UPI", "JOBS", "KYC", "ELECTRICITY", "LOTTERY"];

const MOCK_SCAMS = [
  { id: 1, type: "UPI", title: "Collect Request Trap", desc: "Fraudsters sending requests posing as 'Payment Received'. Victims asked to enter PIN to 'receive' money.", loc: "Mumbai, MH", reports: 1247, severity: "high" },
  { id: 2, type: "JOBS", title: "WhatsApp Tasks Scam", desc: "Offers to pay for liking YouTube videos. Requires initial 'deposit' which is stolen.", loc: "Indore, MP", reports: 892, severity: "high" },
  { id: 3, type: "KYC", title: "Fake HDFC Pan Link", desc: "SMS claiming account suspended. Links to phishing site stealing credentials.", loc: "Delhi, DL", reports: 2104, severity: "critical" },
  { id: 4, type: "ELECTRICITY", title: "Disconnection Threat", desc: "SMS claiming power will be cut tonight. Directs to fake bill payment portal.", loc: "Pune, MP", reports: 653, severity: "medium" },
  { id: 5, type: "LOTTERY", title: "KBC WhatsApp Audio", desc: "Audio message claiming user won ₹25 Lakhs. Requires processing fee.", loc: "Patna, MH", reports: 412, severity: "low" },
  { id: 6, type: "UPI", title: "Customer Care Fraud", desc: "Fake helpline numbers on Google. Fraudsters use AnyDesk to mirror screen.", loc: "Bengaluru, KA", reports: 1530, severity: "critical" },
  { id: 7, type: "JOBS", title: "Data Entry Registration", desc: "Fake company taking ₹1000 registration fee for basic copy-paste work.", loc: "Lucknow, BR", reports: 745, severity: "medium" },
  { id: 8, type: "KYC", title: "SBI Rewards Points", desc: "Claiming rewards will expire. Link asks for debit card details.", loc: "Chennai, KA", reports: 980, severity: "high" },
];

export function Sentinel() {
  const [filter, setFilter] = useState("ALL");

  const filtered = filter === "ALL" ? MOCK_SCAMS : MOCK_SCAMS.filter(s => s.type === filter);

  const getCategoryColor = (type: string) => {
    switch(type) {
      case 'UPI': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
      case 'JOBS': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
      case 'KYC': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'ELECTRICITY': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'LOTTERY': return 'text-pink-400 bg-pink-400/10 border-pink-400/20';
      default: return 'text-white bg-white/10 border-white/20';
    }
  };

  const getSeverityIconColor = (sev: string) => {
    if (sev === 'critical') return 'text-destructive';
    if (sev === 'high') return 'text-amber-500';
    return 'text-primary';
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-8 px-6 flex flex-col gap-8 h-full">
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black tracking-tighter flex items-center gap-3">
            <Activity className="w-8 h-8 text-primary" />
            SENTINEL LIVE FEED
          </h1>
          <p className="text-muted-foreground font-medium mt-1">Real-time Scam Intelligence</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <div className="hidden md:flex items-center mr-2 text-muted-foreground">
            <Filter className="w-4 h-4 mr-2" />
          </div>
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider transition-all border ${filter === c ? 'bg-primary text-primary-foreground border-primary glow-effect' : 'bg-black/40 border-white/10 text-white/60 hover:bg-white/10'}`}
              data-testid={`filter-${c}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((scam, i) => (
          <motion.div
            key={scam.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col gap-4 hover:border-white/20 transition-colors"
          >
            <div className="flex justify-between items-start">
              <span className={`px-3 py-1 rounded-md text-[10px] font-black tracking-widest uppercase border ${getCategoryColor(scam.type)}`}>
                {scam.type}
              </span>
              <ShieldAlert className={`w-5 h-5 ${getSeverityIconColor(scam.severity)}`} />
            </div>

            <div>
              <h3 className="font-bold text-lg mb-1">{scam.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {scam.desc}
              </p>
            </div>

            <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between text-xs font-medium text-white/60">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {scam.loc}
              </div>
              <div className="flex items-center gap-1.5 text-destructive/80">
                <TrendingUp className="w-3.5 h-3.5" />
                {scam.reports.toLocaleString()} reports today
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {filtered.length === 0 && (
        <div className="py-20 text-center text-muted-foreground">
          No alerts found for this category.
        </div>
      )}
    </div>
  );
}
