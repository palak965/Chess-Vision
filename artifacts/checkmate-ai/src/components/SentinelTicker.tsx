import React from "react";
import { AlertOctagon } from "lucide-react";

const ALERTS = [
  "⚠ NEW: Fake HDFC KYC link circulating — 2,847 reports today",
  "⚠ ALERT: WhatsApp job offer scam — Indore region",
  "⚠ TRENDING: UPI collect request fraud spiking in Mumbai",
  "⚠ CRITICAL: Electricity bill disconnection SMS scam active",
  "⚠ NEW: FedEx package delivery fee fraud reported in Delhi",
  "⚠ ALERT: YouTube video liking task scam targeting students"
];

export function SentinelTicker() {
  return (
    <div className="w-full overflow-hidden border-y border-white/5 bg-black/40 backdrop-blur-sm py-2.5 relative">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      
      <div className="flex whitespace-nowrap animate-marquee">
        {/* Duplicate the items to make the marquee seamless */}
        {[...ALERTS, ...ALERTS].map((alert, i) => (
          <div key={i} className="flex items-center mx-6 text-sm font-medium">
            <span className="text-amber-500 mr-2">{alert.split(':')[0]}</span>
            <span className="text-muted-foreground">{alert.split(':')[1]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
