import React from 'react';
import { X, ShieldCheck, MessageSquare, User, Clock } from 'lucide-react';

export default function RawMessagesModal({ ticket, onClose }) {
  if (!ticket) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
      
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                  TRUST VERIFICATION PROOF
                </span>
                <span className="text-xs text-emerald-700 font-semibold">
                  {ticket.count} Raw Messages Clustered
                </span>
              </div>
              <h3 className="font-extrabold text-base text-slate-900 tracking-tight mt-0.5">
                {ticket.issue}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 bg-white hover:bg-slate-100 rounded-lg border border-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Informational Sub-header */}
        <div className="bg-emerald-50 px-4 py-2.5 border-b border-emerald-100 flex items-center gap-2 text-xs text-emerald-900">
          <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            Below are the exact, unedited WhatsApp messages sent by residents tagged with <code className="bg-emerald-100 px-1 py-0.5 rounded font-mono font-bold text-emerald-800">@Helpdesk</code> that formed this cluster ticket.
          </span>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3 bg-slate-50/50">
          {ticket.raw_messages.map((msg, index) => (
            <div
              key={msg.id || index}
              className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 shadow-xs"
            >
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="font-bold text-slate-900">{msg.sender}</span>
                  <span className="bg-slate-100 text-slate-600 text-[10px] px-1.5 py-0.5 rounded font-mono font-medium">
                    {msg.tower} • Flat {msg.flat}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                  <Clock className="w-3 h-3" />
                  <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 text-xs text-slate-800 font-sans leading-relaxed">
                "{msg.rawText}"
              </div>
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>Clustered by Samanvaya.ai Intent Engine</span>
          <button
            onClick={onClose}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-1.5 rounded-lg transition shadow-xs"
          >
            Close Verification View
          </button>
        </div>

      </div>

    </div>
  );
}
