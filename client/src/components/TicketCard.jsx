import React from 'react';
import { Users, Eye, ArrowUpDown, Droplet, Zap, Shield, Volume2, Wrench, Building, MapPin } from 'lucide-react';

const ICON_MAP = {
  'arrow-up-down': ArrowUpDown,
  'droplet': Droplet,
  'zap': Zap,
  'shield': Shield,
  'volume-2': Volume2,
  'wrench': Wrench
};

export default function TicketCard({ ticket, onViewRawFeed }) {
  const IconComponent = ICON_MAP[ticket.icon] || Wrench;

  const priorityStyles = {
    CRITICAL: 'bg-rose-50 text-rose-700 border-rose-200 font-semibold',
    HIGH: 'bg-amber-50 text-amber-700 border-amber-200 font-semibold',
    MEDIUM: 'bg-blue-50 text-blue-700 border-blue-200 font-medium',
    LOW: 'bg-slate-100 text-slate-600 border-slate-200 font-medium'
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-xl p-4 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between gap-3.5">
      
      {/* Header Row */}
      <div className="flex items-start justify-between gap-3">
        
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg border ${
            ticket.priority === 'CRITICAL' ? 'bg-rose-50 text-rose-600 border-rose-200' :
            ticket.priority === 'HIGH' ? 'bg-amber-50 text-amber-600 border-amber-200' :
            'bg-slate-100 text-slate-700 border-slate-200'
          }`}>
            <IconComponent className="w-4 h-4" />
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[10px] uppercase px-2 py-0.5 rounded border ${priorityStyles[ticket.priority]}`}>
                {ticket.priority} PRIORITY
              </span>
              <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded-md font-medium border border-slate-200/80 flex items-center gap-1">
                <Building className="w-3 h-3 text-slate-400" />
                {ticket.category}
              </span>
            </div>

            <h3 className="font-semibold text-base text-slate-900 tracking-tight mt-1">
              {ticket.issue}
            </h3>
          </div>
        </div>

        {/* COMPLAINT VOLUME BADGE */}
        <div className="flex flex-col items-end">
          <div className="bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-semibold text-xs px-3 py-1 rounded-md shadow-2xs flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-emerald-600" />
            <span>{ticket.count} Residents Reporting</span>
          </div>
        </div>

      </div>

      {/* Impacted Flats & Location Metadata */}
      <div className="bg-slate-50/80 rounded-lg p-2.5 border border-slate-200/60 flex items-center justify-between gap-4">
        
        <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar text-xs">
          <span className="text-slate-500 text-[11px] font-medium whitespace-nowrap">Flats Affected:</span>
          <div className="flex items-center gap-1 flex-wrap">
            {ticket.impactedFlats.map((flat, idx) => (
              <span key={idx} className="bg-white text-slate-700 text-xs px-2 py-0.5 rounded border border-slate-200 font-mono font-medium shadow-2xs">
                {flat}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs text-slate-500 font-medium whitespace-nowrap">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          <span>{ticket.subLocation}</span>
        </div>

      </div>

      {/* Action Row: Trust Verification Button */}
      <div className="flex items-center justify-between pt-0.5">
        <span className="text-xs text-slate-400 italic">
          Synthesized from {ticket.raw_messages.length} unedited resident messages
        </span>

        <button
          onClick={() => onViewRawFeed(ticket)}
          className="bg-slate-100 hover:bg-slate-200/70 text-slate-800 font-medium text-xs px-3 py-1.5 rounded-md border border-slate-200 transition flex items-center gap-1.5 shadow-2xs"
        >
          <Eye className="w-3.5 h-3.5 text-slate-500" />
          <span>View Raw Feed ({ticket.count})</span>
        </button>
      </div>

    </div>
  );
}
