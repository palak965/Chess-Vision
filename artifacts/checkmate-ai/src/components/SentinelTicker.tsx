import React from "react";
import { Radio } from "lucide-react";

const ALERTS = [
  { severity: "CRITICAL", text: "Fake HDFC KYC link circulating — 2,847 reports today", region: "Delhi" },
  { severity: "HIGH", text: "WhatsApp job offer scam — Indore region active", region: "MP" },
  { severity: "HIGH", text: "UPI collect request fraud spiking in Mumbai", region: "MH" },
  { severity: "CRITICAL", text: "Electricity bill disconnection SMS scam — nationwide", region: "ALL" },
  { severity: "MEDIUM", text: "FedEx package delivery fee fraud reported", region: "Delhi" },
  { severity: "HIGH", text: "YouTube video liking task scam targeting students", region: "KA" },
  { severity: "CRITICAL", text: "OLX advance payment fraud — 1,102 reports", region: "TN" },
  { severity: "HIGH", text: "Fake SBI reward points expiry phishing link", region: "MH" },
];

const severityColor: Record<string, string> = {
  CRITICAL: "#ff2d55",
  HIGH: "#ffb800",
  MEDIUM: "#00d4ff",
};

export function SentinelTicker() {
  const items = [...ALERTS, ...ALERTS];

  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-20 pointer-events-none" />

      <div className="relative flex items-center border-y border-white/[0.05] py-0 bg-black/30 backdrop-blur-sm">
        {/* Live badge */}
        <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 border-r border-white/[0.07] bg-destructive/10 z-30">
          <Radio className="w-3 h-3 text-destructive animate-pulse" />
          <span className="text-[10px] font-black tracking-[0.2em] text-destructive uppercase whitespace-nowrap">Live</span>
        </div>

        {/* Scrolling text */}
        <div className="flex animate-marquee whitespace-nowrap will-change-transform">
          {items.map((alert, i) => (
            <div key={i} className="flex items-center gap-3 px-8 py-2.5">
              <span
                className="text-[10px] font-black tracking-[0.15em] px-2 py-0.5 rounded"
                style={{
                  color: severityColor[alert.severity],
                  background: `${severityColor[alert.severity]}18`,
                  border: `1px solid ${severityColor[alert.severity]}30`,
                }}
              >
                {alert.severity}
              </span>
              <span className="text-[12px] text-white/60 font-medium">{alert.text}</span>
              <span className="text-[10px] text-white/25 font-medium">{alert.region}</span>
              <span className="text-white/10 select-none mx-2">|</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
