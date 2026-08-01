import React from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw, Send, Radio, AlertTriangle, Building2 } from 'lucide-react';

export default function Header({ stats, onRefresh, onReset, onOpenSimulator, isRefreshing }) {
  return (
    <header className="bg-white border-b border-slate-200/80 sticky top-0 z-40 px-6 py-3.5 shadow-2xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* CLICKABLE BRAND LOGO & SOCIETY IDENTITY */}
        <Link to="/" className="flex items-center gap-3 group cursor-pointer" title="Go to Samanvaya.ai Home">
          <div className="h-9 w-9 rounded-lg bg-slate-900 group-hover:bg-slate-800 text-white flex items-center justify-center font-bold text-base shadow-2xs transition">
            S
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-base tracking-tight text-slate-900 group-hover:text-emerald-700 transition">
                samanvaya<span className="text-emerald-600">.ai</span>
              </h1>
              <span className="bg-slate-100 text-slate-600 text-[11px] px-2 py-0.5 rounded-md font-medium border border-slate-200">
                Backend Triage
              </span>
            </div>
            <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
              <Building2 className="w-3.5 h-3.5 text-slate-400" />
              <span>Samanvaya Heights RWA Secretary</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-700 font-medium">200 Flats</span>
            </p>
          </div>
        </Link>

        {/* Live Metrics & Compliance Stats */}
        <div className="flex items-center gap-3 flex-wrap justify-center">
          
          <div className="flex items-center gap-2.5 bg-slate-50 px-3.5 py-1.5 rounded-lg border border-slate-200/80 text-xs text-slate-600">
            <div className="flex items-center gap-1.5 font-medium">
              <Radio className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              <span>Ingested:</span>
            </div>
            <span className="font-bold text-slate-900 font-mono">{stats.totalIngested || 0}</span>
            <span className="text-slate-300">|</span>
            <span className="text-emerald-700 font-medium">{stats.processedCount || 0} Tagged</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500 font-medium">{stats.ignoredCount || 0} Ignored</span>
          </div>

          {stats.emergencyCount > 0 && (
            <div className="flex items-center gap-1.5 bg-rose-50 text-rose-700 border border-rose-200 px-3 py-1.5 rounded-lg text-xs font-semibold animate-pulse">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
              <span>{stats.emergencyCount} Emergency Alert</span>
            </div>
          )}

          {/* Uncluttered Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenSimulator}
              className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-medium px-3.5 py-1.5 rounded-lg text-xs transition shadow-2xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Simulate WhatsApp</span>
            </button>

            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="p-1.5 bg-white hover:bg-slate-50 text-slate-600 rounded-lg text-xs transition border border-slate-200 shadow-2xs"
              title="Refresh Triage Engine"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-emerald-600' : ''}`} />
            </button>

            <button
              onClick={onReset}
              className="px-2.5 py-1.5 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-lg text-xs transition border border-slate-200 shadow-2xs font-medium"
              title="Reset dataset to initial 15 messages"
            >
              Reset
            </button>
          </div>

        </div>

      </div>
    </header>
  );
}
