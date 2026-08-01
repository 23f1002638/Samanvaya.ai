import React from 'react';
import { AlertTriangle, ShieldAlert, PhoneCall, Radio, CheckCircle2 } from 'lucide-react';

export default function EmergencyCard({ alert, onResolve }) {
  if (!alert) return null;

  return (
    <div className="bg-rose-50/80 border-l-4 border-rose-500 rounded-r-xl p-4 text-slate-900 shadow-2xs mb-5">
      
      {/* Top Banner Alert Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-rose-200/60 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-md bg-rose-600 text-white shadow-2xs">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-rose-600 text-white font-bold text-[10px] uppercase tracking-wider px-1.5 py-0.2 rounded">
                LEVEL 1 EMERGENCY ALERT
              </span>
              <span className="text-xs text-rose-800">
                Trigger Keyword: <strong className="text-rose-950 font-semibold">{alert.keyword}</strong>
              </span>
            </div>
            <h3 className="font-semibold text-base tracking-tight text-slate-900 mt-0.5">
              {alert.title} - {alert.location}
            </h3>
          </div>
        </div>

        <button
          onClick={() => onResolve(alert.alertId)}
          className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3 py-1 rounded-md text-xs font-medium transition flex items-center gap-1 shadow-2xs"
        >
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          Resolve
        </button>
      </div>

      {/* Emergency Content Detail */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-white/70 p-3 rounded-md border border-rose-200/50 text-xs mb-3">
        <div>
          <span className="text-slate-500 font-medium block">Reported By:</span>
          <span className="font-semibold text-slate-800">{alert.reporter} ({alert.location})</span>
        </div>
        <div>
          <span className="text-slate-500 font-medium block">Detection Time:</span>
          <span className="font-medium text-slate-800">
            {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        <div>
          <span className="text-slate-500 font-medium block">Bypass Status:</span>
          <span className="font-medium text-rose-700">
            Direct Emergency Override (Clustering Bypassed)
          </span>
        </div>
      </div>

      {/* Raw Incoming Message Payload - Standard Sans Font, Italicized, Muted Text */}
      <div className="bg-white/80 p-3 rounded-md border border-rose-200/60 text-xs font-sans italic text-slate-600 mb-3">
        <span className="text-slate-500 not-italic font-medium text-[11px] block mb-0.5">Raw WhatsApp Message:</span>
        "{alert.rawMessage}"
      </div>

      {/* Standardized Action Buttons */}
      <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-rose-200/60">
        <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4 text-rose-600" />
          RWA Emergency Response Actions:
        </span>

        <div className="flex items-center gap-2">
          {/* Primary Action: Solid bg-rose-600 */}
          <button 
            onClick={() => alert("🚨 ALERT DISPATCHED: Society Gate Guards dispatched to Tower B Basement!")}
            className="bg-rose-600 hover:bg-rose-700 text-white font-medium text-xs px-3.5 py-1.5 rounded-md transition shadow-2xs flex items-center gap-1.5"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Dispatch Security
          </button>

          {/* Secondary Action: Clean Outline Button */}
          <button 
            onClick={() => alert("📢 BROADCAST SENT: Emergency SMS sent to residents!")}
            className="bg-white hover:bg-rose-100/50 text-rose-700 border border-rose-300 font-medium text-xs px-3.5 py-1.5 rounded-md transition flex items-center gap-1.5 shadow-2xs"
          >
            <Radio className="w-3.5 h-3.5 text-rose-600" />
            Broadcast Emergency SMS
          </button>
        </div>
      </div>

    </div>
  );
}
