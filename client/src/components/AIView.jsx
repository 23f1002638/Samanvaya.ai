import React from 'react';
import { Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';
import TicketCard from './TicketCard.jsx';
import EmergencyCard from './EmergencyCard.jsx';

export default function AIView({ tickets, emergencyAlerts, onViewRawFeed, onResolveEmergency }) {
  const activeEmergencies = emergencyAlerts || [];

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      
      {/* Header */}
      <div className="p-4 border-b border-slate-100 bg-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-slate-100 text-slate-700">
            <Sparkles className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <h2 className="font-semibold text-sm text-slate-900 flex items-center gap-2">
              The Synthesis: AI Triage View
              <span className="bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded-md font-medium border border-slate-200">
                {tickets.length} Active Tickets
              </span>
            </h2>
            <p className="text-xs text-slate-500">Silent backend intent clustering engine</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="flex items-center gap-1 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200/80 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Meta Compliance Active
          </span>
        </div>
      </div>

      {/* Triage Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4 bg-slate-50/50">
        
        {/* LEVEL 1 EMERGENCY CARDS */}
        {activeEmergencies.map((alert) => (
          <EmergencyCard
            key={alert.alertId}
            alert={alert}
            onResolve={onResolveEmergency}
          />
        ))}

        {/* CLUSTERED TICKET CARDS */}
        {tickets.length === 0 && activeEmergencies.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-slate-200/80 p-8 shadow-2xs">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
            <h3 className="text-sm font-semibold text-slate-800">All Society Issues Triaged</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              No active complaints tagged with @Helpdesk. Non-helpdesk chatter is automatically filtered by compliance rules.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {tickets.map((ticket) => (
              <TicketCard
                key={ticket.clusterId}
                ticket={ticket}
                onViewRawFeed={onViewRawFeed}
              />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}
