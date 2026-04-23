import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Shield, Upload, Search, Activity, X, Zap, Users, Lock } from "lucide-react";
import { SentinelTicker } from "@/components/SentinelTicker";

type HomeProps = {
  onScan: (text: string, hasImage: boolean) => void;
};

function useCountUp(target: number, duration = 2000, delay = 600) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  return (node: HTMLSpanElement | null) => {
    if (!node || started.current) return;
    started.current = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const animate = (now: number) => {
        const elapsed = now - start - delay;
        if (elapsed < 0) { requestAnimationFrame(animate); return; }
        const p = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(eased * target));
        if (p < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, { threshold: 0.1 });
    observer.observe(node);
  };
}

const STATS = [
  { value: 3200000, display: "3.2M+", label: "Scans Run", icon: Activity, suffix: "" },
  { value: 847, display: "₹847Cr", label: "Protected", icon: Lock, suffix: "" },
  { value: 992, display: "99.2%", label: "Accuracy", icon: Zap, suffix: "" },
];

export function Home({ onScan }: HomeProps) {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) readFile(file);
  };

  const readFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file?.type.startsWith("image/")) readFile(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = () => onScan(text, !!imagePreview);

  const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
  const item = {
    hidden: { y: 22, opacity: 0, filter: "blur(4px)" },
    visible: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="w-full max-w-[860px] mx-auto pt-16 pb-24 px-5 flex flex-col gap-16">

      {/* Hero */}
      <motion.div
        className="flex flex-col items-center text-center gap-5"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={item}>
          <div className="relative inline-flex">
            <div className="animate-float w-[72px] h-[72px] rounded-[20px] flex items-center justify-center bg-primary/10 border border-primary/20 glow-cyan">
              <Shield className="w-9 h-9 text-primary" />
            </div>
            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-background animate-pulse" />
          </div>
        </motion.div>

        <motion.div variants={item} className="flex flex-col items-center gap-3">
          <h1 className="text-[clamp(42px,8vw,80px)] font-black leading-[0.94] tracking-[-0.03em]">
            <span className="text-white">Checkmate</span>{" "}
            <span className="text-gradient-cyan animate-flicker">AI</span>
          </h1>
          <p className="text-[15px] text-white/40 font-semibold tracking-[0.18em] uppercase">
            India's Forensic Fraud Shield
          </p>
        </motion.div>

        <motion.div variants={item} className="flex items-center gap-2 mt-2">
          <Users className="w-3.5 h-3.5 text-white/25" />
          <span className="text-[12px] text-white/30 font-medium">Trusted by 3.2M+ Indians</span>
        </motion.div>
      </motion.div>

      {/* Input card */}
      <motion.div
        className="relative rounded-[24px] overflow-hidden gradient-border"
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="glass-card-bright p-7 md:p-8 flex flex-col gap-5">
          {/* Subtle grid overlay */}
          <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4 text-primary" />
              <span className="text-[13px] font-bold tracking-[0.06em] text-white/70 uppercase">
                Analyze Suspicious Content
              </span>
            </div>

            {/* Text input */}
            <div className="relative">
              <textarea
                className="w-full h-[120px] bg-black/35 border border-white/[0.07] rounded-[14px] p-4 text-[14px] text-white/90 placeholder:text-white/20 focus:outline-none focus:border-primary/35 focus:bg-black/45 resize-none transition-all duration-300 font-mono leading-relaxed"
                placeholder="Paste an SMS, WhatsApp message, UPI link, or job offer here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                data-testid="input-fraud-text"
              />
              {text.length > 0 && (
                <button
                  onClick={() => setText("")}
                  className="absolute top-3 right-3 p-1 rounded-md bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-white/40" />
                </button>
              )}
            </div>

            {/* Drop zone */}
            <div
              className={`relative w-full rounded-[14px] border-2 transition-all duration-300 cursor-pointer ${
                isDragging
                  ? "border-primary/70 bg-primary/8 scale-[1.01]"
                  : imagePreview
                  ? "border-primary/30 bg-primary/5"
                  : "border-white/[0.06] hover:border-white/[0.12] bg-black/20 hover:bg-black/30"
              }`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => !imagePreview && fileInputRef.current?.click()}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
                data-testid="input-fraud-image"
              />

              {imagePreview ? (
                <div className="relative p-3 flex justify-center">
                  <div className="relative max-w-[280px] w-full aspect-video rounded-xl overflow-hidden border border-white/10">
                    <img src={imagePreview} alt="Evidence" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-2 left-2 text-[10px] text-white/60 font-medium">Screenshot uploaded</div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeImage(); }}
                    className="absolute top-4 right-4 p-1.5 bg-black/70 hover:bg-destructive/80 rounded-full backdrop-blur-sm transition-colors border border-white/10"
                    data-testid="btn-remove-image"
                  >
                    <X className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 py-7 pointer-events-none">
                  <Upload className="w-6 h-6 text-white/20 mb-1" />
                  <p className="text-[13px] font-medium text-white/40">Drag screenshot here</p>
                  <p className="text-[11px] text-white/20">or click to browse</p>
                </div>
              )}
            </div>

            {/* CTA */}
            <motion.button
              onClick={handleSubmit}
              className="shimmer-btn relative w-full py-4 rounded-[14px] bg-primary text-primary-foreground font-black text-[15px] tracking-[0.12em] uppercase flex items-center justify-center gap-3 transition-all duration-200 glow-cyan"
              whileHover={{ scale: 1.015, boxShadow: "0 0 40px 8px rgba(0,212,255,0.3)" }}
              whileTap={{ scale: 0.975 }}
              data-testid="btn-checkmate"
            >
              <Shield className="w-5 h-5" />
              Checkmate
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Ticker */}
      <motion.div
        className="-mx-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <SentinelTicker />
      </motion.div>

      {/* Stats */}
      <motion.div
        className="grid grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        {STATS.map((stat, i) => (
          <StatCard key={i} stat={stat} delay={0.65 + i * 0.07} />
        ))}
      </motion.div>

      {/* Bottom trust row */}
      <motion.div
        className="flex flex-wrap items-center justify-center gap-6 text-[11px] text-white/20 font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        {["MHA Certified Methodology", "National Cybercrime Portal", "1930 Helpline Integration", "Zero Data Stored"].map((tag) => (
          <span key={tag} className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-primary/40 inline-block" />
            {tag}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function StatCard({ stat, delay }: { stat: typeof STATS[0]; delay: number }) {
  const [val, setVal] = useState(0);
  const started = useRef(false);

  const refCb = (node: HTMLDivElement | null) => {
    if (!node || started.current) return;
    started.current = true;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      const duration = 1400;
      const start = performance.now();
      const animate = (now: number) => {
        const elapsed = now - start;
        const p = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(Math.round(eased * 100));
        if (p < 1) requestAnimationFrame(animate);
      };
      setTimeout(() => requestAnimationFrame(animate), delay * 1000);
    }, { threshold: 0.1 });
    obs.observe(node);
  };

  return (
    <motion.div
      ref={refCb}
      className="gradient-border glass-card rounded-[18px] p-5 flex flex-col items-center text-center gap-2"
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <stat.icon className="w-4.5 h-4.5 text-primary/60 mb-1" />
      <span className="text-[26px] md:text-[30px] font-black tracking-[-0.02em] text-white">{stat.display}</span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35">{stat.label}</span>
    </motion.div>
  );
}
