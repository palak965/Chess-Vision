import React from "react";
import { Radio } from "lucide-react";

const ALERTS = [
  { level: "CRITICAL", text: "Fake HDFC KYC link circulating — 2,847 reports today", region: "Delhi" },
  { level: "HIGH",     text: "WhatsApp job offer scam active in Indore region",       region: "MP" },
  { level: "HIGH",     text: "UPI collect request fraud spiking in Mumbai",           region: "MH" },
  { level: "CRITICAL", text: "Electricity bill disconnection SMS scam — nationwide",  region: "ALL" },
  { level: "MEDIUM",   text: "FedEx package delivery fee fraud — reported in Delhi",  region: "DL" },
  { level: "HIGH",     text: "YouTube task scam targeting college students",          region: "KA" },
  { level: "CRITICAL", text: "OLX advance payment fraud — 1,102 reports today",      region: "TN" },
];

const COLOR: Record<string, string> = {
  CRITICAL: "#B91C1C",
  HIGH:     "#B45309",
  MEDIUM:   "#2563EB",
};

const BG: Record<string, string> = {
  CRITICAL: "#FEF2F2",
  HIGH:     "#FFFBEB",
  MEDIUM:   "#EFF6FF",
};

export function SentinelTicker() {
  const items = [...ALERTS, ...ALERTS];

  return (
    <div className="relative w-full overflow-hidden bg-white border-y border-[#E5E7EB]">
      {/* fade edges */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />

      <div className="flex items-stretch">
        {/* "Live" pill */}
        <div className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 bg-[#F8FAFC] border-r border-[#E5E7EB] z-30">
          <Radio className="w-3 h-3 text-red-600 animate-pulse-subtle" />
          <span className="text-[10px] font-black tracking-[0.18em] uppercase text-red-700 whitespace-nowrap">Live</span>
        </div>

        {/* Scroll */}
        <div className="flex animate-marquee whitespace-nowrap">
          {items.map((a, i) => (
            <div key={i} className="flex items-center gap-3 px-7 py-2">
              <span
                className="text-[9px] font-black tracking-[0.12em] uppercase px-2 py-0.5 rounded"
                style={{ color: COLOR[a.level], background: BG[a.level] }}
              >
                {a.level}
              </span>
              <span className="text-[12px] text-[#64748B] font-medium">{a.text}</span>
              <span className="text-[10px] text-[#CBD5E1] font-medium">{a.region}</span>
              <span className="text-[#E5E7EB] mx-1">·</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
