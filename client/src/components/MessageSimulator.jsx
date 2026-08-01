import React, { useState } from 'react';
import { X, Send, Sparkles } from 'lucide-react';

export default function MessageSimulator({ onClose, onSendMessage }) {
  const [sender, setSender] = useState('Alok Saxena');
  const [flat, setFlat] = useState('704');
  const [tower, setTower] = useState('Tower B');
  const [text, setText] = useState('@Helpdesk lift in Tower B is shaking again!');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsSubmitting(true);
    await onSendMessage({ sender, flat, tower, text: text.trim() });
    setIsSubmitting(false);
    onClose();
  };

  const handlePreset = (presetText) => {
    setText(presetText);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-xs animate-fade-in">
      
      <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full flex flex-col shadow-xl overflow-hidden">
        
        {/* Uncluttered Modal Header */}
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-slate-900 text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">
                Simulate WhatsApp Webhook
              </h3>
              <p className="text-xs text-slate-500">Test live message ingestion and backend clustering</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 bg-white hover:bg-slate-100 rounded-lg border border-slate-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Quick Presets */}
        <div className="bg-slate-50/60 p-3.5 border-b border-slate-100 space-y-2">
          <span className="text-[11px] font-semibold text-slate-500 block">
            Quick Demo Presets:
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handlePreset('@Helpdesk lift in Tower B is completely stuck again!')}
              className="text-xs bg-white hover:bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md border border-slate-200 font-medium transition shadow-2xs"
            >
              🛗 Lift Complaint (+1 count)
            </button>
            <button
              type="button"
              onClick={() => handlePreset('@Helpdesk FIRE AND SMOKE REPORTED IN TOWER A LOBBY!')}
              className="text-xs bg-rose-50 hover:bg-rose-100 text-rose-800 px-2.5 py-1 rounded-md border border-rose-200 font-medium transition shadow-2xs"
            >
              🚨 Fire Emergency (Bypass)
            </button>
            <button
              type="button"
              onClick={() => handlePreset('@Helpdesk no water supply in Block C flat 402')}
              className="text-xs bg-white hover:bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md border border-slate-200 font-medium transition shadow-2xs"
            >
              💧 Water Tank Issue
            </button>
            <button
              type="button"
              onClick={() => handlePreset('Good evening neighbors, who is up for tennis tomorrow morning?')}
              className="text-xs bg-white hover:bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md border border-slate-200 font-medium transition shadow-2xs"
            >
              💬 Casual Chatter (Ignored)
            </button>
          </div>
        </div>

        {/* Uncluttered Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-slate-600 font-medium block mb-1">Resident Name</label>
              <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                required
              />
            </div>
            <div>
              <label className="text-xs text-slate-600 font-medium block mb-1">Tower</label>
              <select
                value={tower}
                onChange={(e) => setTower(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
              >
                <option value="Tower A">Tower A</option>
                <option value="Tower B">Tower B</option>
                <option value="Block C">Block C</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-600 font-medium block mb-1">Flat No.</label>
              <input
                type="text"
                value={flat}
                onChange={(e) => setFlat(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-slate-400"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-slate-600 font-medium">WhatsApp Message Text</label>
              <span className="text-[10px] text-emerald-700 font-medium">Prefix with @Helpdesk to trigger engine</span>
            </div>
            <textarea
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. @Helpdesk lift doors not closing in Tower B..."
              className="w-full bg-white border border-slate-200 rounded-md p-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 font-sans"
              required
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 bg-slate-100 text-slate-700 text-xs rounded-md hover:bg-slate-200 transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-md transition shadow-2xs flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Webhook Message</span>
            </button>
          </div>

        </form>

      </div>

    </div>
  );
}
