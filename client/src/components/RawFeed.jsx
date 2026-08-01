import React, { useState } from 'react';
import { MessageSquare, Search, ShieldCheck, EyeOff, AlertCircle, Plus } from 'lucide-react';

export default function RawFeed({ messages, onOpenSimulator }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState('ALL');

  const filteredMessages = messages.filter(msg => {
    const matchesSearch = msg.rawText.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          msg.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          msg.tower.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    if (filterMode === 'HELPDESK') return msg.isHelpdeskTagged;
    if (filterMode === 'IGNORED') return !msg.isHelpdeskTagged;
    return true;
  });

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      
      {/* Feed Header */}
      <div className="p-4 border-b border-slate-100 bg-white flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-slate-100 text-slate-700">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-slate-900 flex items-center gap-2">
                The Noise: Raw WhatsApp Feed
                <span className="text-slate-400 font-normal text-xs">
                  ({messages.length})
                </span>
              </h2>
              <p className="text-xs text-slate-500">Unfiltered incoming messages from 200-flat group</p>
            </div>
          </div>

          <button
            onClick={onOpenSimulator}
            className="text-xs bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-md transition flex items-center gap-1 font-medium shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5 text-slate-500" />
            Post Msg
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Filter by sender, text, tower..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-slate-300 transition"
            />
          </div>

          <div className="flex items-center bg-slate-100 p-0.5 rounded-md text-xs font-medium">
            <button
              onClick={() => setFilterMode('ALL')}
              className={`px-2 py-1 rounded-xs transition ${filterMode === 'ALL' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'}`}
            >
              All
            </button>
            <button
              onClick={() => setFilterMode('HELPDESK')}
              className={`px-2 py-1 rounded-xs transition ${filterMode === 'HELPDESK' ? 'bg-white text-emerald-700 shadow-2xs font-semibold' : 'text-slate-600'}`}
            >
              @Helpdesk
            </button>
            <button
              onClick={() => setFilterMode('IGNORED')}
              className={`px-2 py-1 rounded-xs transition ${filterMode === 'IGNORED' ? 'bg-white text-slate-800 shadow-2xs font-semibold' : 'text-slate-600'}`}
            >
              Ignored
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Slack-like Chat Feed */}
      <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-slate-100 bg-white">
        {filteredMessages.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs">
            No messages match your search filter.
          </div>
        ) : (
          filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className={`p-3.5 hover:bg-slate-50/80 transition-colors ${
                msg.isEmergency ? 'bg-rose-50/50' : ''
              }`}
            >
              {/* Sender info line */}
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-slate-900">{msg.sender}</span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {msg.tower} • Flat {msg.flat}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>

                  {/* Shrunk subtle badges */}
                  {msg.isEmergency ? (
                    <span className="bg-rose-100 text-rose-700 text-[10px] font-semibold px-1.5 py-0.2 rounded flex items-center gap-0.5">
                      <AlertCircle className="w-2.5 h-2.5" /> Emergency
                    </span>
                  ) : msg.isHelpdeskTagged ? (
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/60 text-[10px] font-medium px-1.5 py-0.2 rounded flex items-center gap-0.5">
                      <ShieldCheck className="w-2.5 h-2.5 text-emerald-600" /> Processed
                    </span>
                  ) : (
                    <span className="bg-slate-100 text-slate-500 border border-slate-200/60 text-[10px] font-medium px-1.5 py-0.2 rounded flex items-center gap-0.5" title="Compliance: Bypassed clustering engine (No @Helpdesk tag)">
                      <EyeOff className="w-2.5 h-2.5 text-slate-400" /> Ignored
                    </span>
                  )}
                </div>
              </div>

              {/* Text content - Chat message style */}
              <p className="text-xs text-slate-700 leading-relaxed font-sans">
                {msg.rawText}
              </p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
