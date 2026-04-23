import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Shield, Upload, Search, Activity, FileText, ImageIcon, X } from "lucide-react";
import { SentinelTicker } from "@/components/SentinelTicker";

type HomeProps = {
  onScan: (text: string, hasImage: boolean) => void;
};

export function Home({ onScan }: HomeProps) {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-12 px-6 flex flex-col gap-12">
      
      {/* Hero Header */}
      <div className="flex flex-col items-center text-center gap-4">
        <motion.div 
          className="w-24 h-24 rounded-2xl glass-card flex items-center justify-center glow-effect mb-4"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <Shield className="w-12 h-12 text-primary" />
        </motion.div>
        <motion.h1 
          className="text-5xl md:text-7xl font-black tracking-tighter"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          CHECKMATE <span className="text-primary">AI</span>
        </motion.h1>
        <motion.p 
          className="text-xl text-muted-foreground font-medium tracking-wide uppercase"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          India's Forensic Fraud Shield
        </motion.p>
      </div>

      {/* Input Section */}
      <motion.div 
        className="w-full glass-card rounded-2xl border border-white/10 p-1 relative overflow-hidden"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col gap-4 p-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Search className="w-5 h-5 text-primary" />
            Analyze Suspicious Message or Payment Request
          </h3>
          
          <textarea
            className="w-full h-32 bg-black/40 border border-white/5 rounded-xl p-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none font-mono text-sm"
            placeholder="Paste SMS, WhatsApp message, email, or UPI payment link here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            data-testid="input-fraud-text"
          />

          <div 
            className={`w-full border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center transition-colors ${imagePreview ? 'border-primary/50 bg-primary/5' : 'border-white/10 hover:border-white/20 bg-black/20'}`}
            onDragOver={(e) => e.preventDefault()}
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
              <div className="relative w-full max-w-xs aspect-video rounded-lg overflow-hidden border border-white/20">
                <img src={imagePreview} alt="Evidence" className="w-full h-full object-cover" />
                <button 
                  onClick={(e) => { e.stopPropagation(); removeImage(); }}
                  className="absolute top-2 right-2 p-1 bg-black/60 hover:bg-destructive rounded-full backdrop-blur transition-colors"
                  data-testid="btn-remove-image"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground cursor-pointer pointer-events-none">
                <Upload className="w-8 h-8 mb-2 opacity-50" />
                <p className="font-medium text-white/70">Drag & drop screenshot here</p>
                <p className="text-xs">or click to browse (JPG, PNG)</p>
              </div>
            )}
          </div>

          <button
            onClick={() => onScan(text, !!imagePreview)}
            className="w-full py-4 mt-2 rounded-xl bg-primary text-primary-foreground font-black text-xl tracking-widest hover:bg-primary/90 transition-all glow-effect hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3"
            data-testid="btn-checkmate"
          >
            <Shield className="w-6 h-6" />
            CHECKMATE
          </button>
        </div>
      </motion.div>

      {/* Sentinel Ticker */}
      <motion.div 
        className="w-full -mx-6 px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <SentinelTicker />
      </motion.div>

      {/* Stats Row */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {[
          { label: "Scans Run", value: "3.2M+", icon: Activity },
          { label: "Protected", value: "₹847 Cr", icon: Shield },
          { label: "Accuracy", value: "99.2%", icon: FileText }
        ].map((stat, i) => (
          <div key={i} className="glass-card rounded-2xl p-6 border border-white/5 flex flex-col items-center text-center gap-2">
            <stat.icon className="w-6 h-6 text-primary mb-2 opacity-80" />
            <h4 className="text-3xl font-black">{stat.value}</h4>
            <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
