import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Shield, Upload, Search, X, Activity, Lock, Zap, CheckCircle } from "lucide-react";
import { SentinelTicker } from "@/components/SentinelTicker";

type HomeProps = { onScan: (text: string, hasImage: boolean) => void };

const STATS = [
  { value: "3.2M+",  label: "Scans Run",  icon: Activity },
  { value: "₹847Cr", label: "Protected",  icon: Lock },
  { value: "99.2%",  label: "Accuracy",   icon: Zap },
];

const TRUST_BADGES = [
  "MHA Certified Methodology",
  "National Cybercrime Portal",
  "Zero Data Stored",
  "1930 Helpline Integration",
];

export function Home({ onScan }: HomeProps) {
  const [text, setText]               = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging]   = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const readFile = (file: File) => {
    const r = new FileReader();
    r.onloadend = () => setImagePreview(r.result as string);
    r.readAsDataURL(file);
  };

  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };
  const fadeUp  = {
    hidden:  { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="max-w-[760px] mx-auto px-5 pt-14 pb-24 flex flex-col gap-14">

      {/* ── Hero ── */}
      <motion.div
        className="flex flex-col items-center text-center gap-4"
        variants={stagger} initial="hidden" animate="visible"
      >
        <motion.div variants={fadeUp}>
          <div className="animate-float inline-flex w-[68px] h-[68px] rounded-[18px] bg-blue-600 items-center justify-center shadow-lg shadow-blue-100">
            <Shield className="w-8 h-8 text-white" />
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="flex flex-col gap-2">
          <h1 className="text-[clamp(38px,7vw,68px)] font-black leading-[0.95] tracking-[-0.03em] text-[#0F172A]">
            Checkmate <span className="text-blue-600">AI</span>
          </h1>
          <p className="text-[15px] text-[#64748B] font-medium tracking-[0.06em] uppercase">
            India's Forensic Fraud Shield
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="flex items-center gap-1.5 mt-1">
          <CheckCircle className="w-3.5 h-3.5 text-green-600" />
          <span className="text-[12px] text-[#94A3B8] font-medium">Trusted by 3.2M+ Indians across 28 states</span>
        </motion.div>
      </motion.div>

      {/* ── Scanner card ── */}
      <motion.div
        className="card-surface-elevated p-7 flex flex-col gap-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.22, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-blue-600" />
          <span className="text-[12px] font-semibold text-[#94A3B8] tracking-[0.08em] uppercase">
            Analyze Suspicious Content
          </span>
        </div>

        {/* Textarea */}
        <div className="relative">
          <textarea
            className="w-full h-[116px] bg-[#F8FAFC] border border-[#E5E7EB] rounded-[10px] p-4 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-400 resize-none transition-all duration-200 font-mono leading-relaxed"
            placeholder="Paste an SMS, WhatsApp message, UPI link, or job offer here…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            data-testid="input-fraud-text"
          />
          {text && (
            <button
              onClick={() => setText("")}
              className="absolute top-3 right-3 w-6 h-6 rounded-md bg-[#E5E7EB] hover:bg-[#CBD5E1] flex items-center justify-center transition-colors"
            >
              <X className="w-3.5 h-3.5 text-[#64748B]" />
            </button>
          )}
        </div>

        {/* Drop zone */}
        <div
          className={`w-full rounded-[10px] border-2 border-dashed transition-all duration-200 cursor-pointer ${
            isDragging
              ? "border-blue-400 bg-blue-50 scale-[1.01]"
              : imagePreview
              ? "border-blue-300 bg-blue-50/60"
              : "border-[#E5E7EB] hover:border-blue-300 hover:bg-[#F8FAFC] bg-[#FAFAFA]"
          }`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files?.[0]; if (f?.type.startsWith("image/")) readFile(f); }}
          onClick={() => !imagePreview && fileRef.current?.click()}
        >
          <input type="file" ref={fileRef} className="hidden" accept="image/*"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) readFile(f); }}
            data-testid="input-fraud-image"
          />
          {imagePreview ? (
            <div className="relative p-4 flex justify-center">
              <div className="relative max-w-[280px] w-full aspect-video rounded-lg overflow-hidden border border-[#E5E7EB]">
                <img src={imagePreview} alt="Evidence" className="w-full h-full object-cover" />
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setImagePreview(null); if (fileRef.current) fileRef.current.value = ""; }}
                className="absolute top-5 right-5 w-7 h-7 bg-white shadow-sm border border-[#E5E7EB] hover:bg-red-50 rounded-full flex items-center justify-center transition-colors"
                data-testid="btn-remove-image"
              >
                <X className="w-3.5 h-3.5 text-[#64748B]" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5 py-7 pointer-events-none">
              <Upload className="w-5 h-5 text-[#94A3B8] mb-1" />
              <p className="text-[13px] font-medium text-[#64748B]">Drag screenshot here</p>
              <p className="text-[11px] text-[#94A3B8]">or click to browse · JPG, PNG</p>
            </div>
          )}
        </div>

        {/* CTA */}
        <motion.button
          onClick={() => onScan(text, !!imagePreview)}
          className="btn-primary w-full py-3.5 flex items-center justify-center gap-2.5 text-[15px] font-bold"
          whileHover={{ scale: 1.008 }}
          whileTap={{ scale: 0.99 }}
          data-testid="btn-checkmate"
        >
          <Shield className="w-4.5 h-4.5" />
          Run Checkmate Analysis
        </motion.button>
      </motion.div>

      {/* ── Ticker ── */}
      <motion.div
        className="-mx-5"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 0.38 }}
      >
        <SentinelTicker />
      </motion.div>

      {/* ── Stats ── */}
      <motion.div
        className="grid grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.44, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {STATS.map((s, i) => (
          <div key={i} className="card-surface p-5 flex flex-col items-center text-center gap-2">
            <s.icon className="w-4 h-4 text-blue-500 mb-1" />
            <span className="text-[24px] font-black tracking-[-0.02em] text-[#0F172A]">{s.value}</span>
            <span className="text-label">{s.label}</span>
          </div>
        ))}
      </motion.div>

      {/* ── Trust badges ── */}
      <motion.div
        className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 0.58 }}
      >
        {TRUST_BADGES.map((b) => (
          <span key={b} className="flex items-center gap-1.5 text-[11px] text-[#94A3B8] font-medium">
            <span className="w-1 h-1 rounded-full bg-blue-300 inline-block" />
            {b}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
