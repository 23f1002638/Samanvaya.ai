import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, EyeOff, Lock, FileCheck, CheckCircle2, Building2, Server } from 'lucide-react';

export default function MetaCompliancePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans relative overflow-hidden bg-grid-pattern-light selection:bg-emerald-500 selection:text-white">
      
      {/* Navigation */}
      <nav className="relative z-20 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-slate-200/80 bg-white/80 backdrop-blur-xs">
        <Link to="/" className="flex items-center gap-3 group cursor-pointer" title="Go to Samanvaya.ai Home">
          <div className="h-9 w-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-base shadow-2xs group-hover:bg-slate-800 transition">
            S
          </div>
          <div>
            <span className="font-bold text-base tracking-tight text-slate-900 font-mono group-hover:text-emerald-700 transition">
              samanvaya<span className="text-emerald-600">.ai</span>
            </span>
            <span className="ml-2 text-[11px] bg-slate-200/70 text-slate-700 px-2 py-0.5 rounded-md font-medium border border-slate-300">
              Meta Compliance
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 text-xs text-slate-600 font-medium">
            <Link to="/features" className="hover:text-slate-900 transition">Features</Link>
            <Link to="/compliance" className="text-slate-900 font-semibold underline">Meta Compliance</Link>
            <Link to="/dashboard" className="hover:text-slate-900 transition">Dashboard</Link>
          </div>

          <Link
            to="/dashboard"
            className="bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs px-4 py-2 rounded-lg transition shadow-2xs flex items-center gap-1.5"
          >
            <span>Live Triage Demo</span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
          </Link>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Meta WhatsApp Business API Privacy Framework</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-3xl mx-auto">
          Privacy-First Architecture for Large Resident Groups
        </h1>
        <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          How Samanvaya.ai ensures 100% compliance with Meta privacy standards in 200+ flat WhatsApp group chats while enabling automated helpdesk triage.
        </p>
      </section>

      {/* Compliance Pillars Grid */}
      <section className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Pillar 1 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="p-3 w-fit rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">1. The @Helpdesk Mention Compliance Rule</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            In massive 200-flat WhatsApp group chats, parsing all messages would violate resident privacy. Samanvaya.ai enforces a strict compliance pivot: the backend explicitly <strong>IGNORES</strong> any message that does not start with <code className="text-emerald-800 bg-slate-100 px-1 py-0.5 rounded font-mono font-semibold">@Helpdesk</code>.
          </p>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 text-xs text-slate-700 space-y-1">
            <span className="text-slate-500 font-semibold block">Execution Logic:</span>
            <div className="font-mono text-[11px] text-slate-800">
              const helpdeskRegex = /^@Helpdesk\b/i;<br />
              const isHelpdeskTagged = helpdeskRegex.test(trimmedText);<br />
              if (!isHelpdeskTagged) return status: 'IGNORED';
            </div>
          </div>
        </div>

        {/* Pillar 2 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="p-3 w-fit rounded-xl bg-slate-100 text-slate-800 border border-slate-200">
            <EyeOff className="w-6 h-6 text-slate-700" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">2. Zero Retention for Un-tagged Resident Chatter</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Casual greetings, personal conversations, and non-service chatter bypass AI vector embeddings and LLM training queues entirely. They are marked <code className="text-slate-700 bg-slate-100 px-1 py-0.5 rounded font-semibold">IGNORED</code> and excluded from intent clustering.
          </p>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 text-xs text-slate-700 flex items-center justify-between font-medium">
            <span>Non-Helpdesk Chatter Status</span>
            <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded text-[11px] font-mono">Bypassed & Ignored</span>
          </div>
        </div>

        {/* Pillar 3 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="p-3 w-fit rounded-xl bg-blue-50 text-blue-700 border border-blue-200">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">3. RWA Executive Data Governance & Security</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            All data ingested through WhatsApp Business API webhooks is encrypted in transit and at rest. Access to the synthesized triage dashboard is strictly restricted to authorized Resident Welfare Association executive credentials.
          </p>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 text-xs text-slate-700 space-y-1">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>TLS 1.3 Webhook Transport Encryption</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Strict Role-Based Executive Access</span>
            </div>
          </div>
        </div>

        {/* Pillar 4 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="p-3 w-fit rounded-xl bg-teal-50 text-teal-700 border border-teal-200">
            <FileCheck className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">4. Transparent Real-Time Audit Metrics</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            The Secretary Triage Dashboard features a real-time compliance pill header displaying exact metrics for every ingested message stream: Total Ingested vs Tagged vs Ignored.
          </p>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 text-xs font-mono text-slate-800 flex items-center justify-between">
            <span>Ingested: 15</span>
            <span className="text-emerald-700 font-bold">12 Tagged @Helpdesk</span>
            <span className="text-slate-500 font-medium">3 Ignored Chatter</span>
          </div>
        </div>

      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center space-y-4">
          <h3 className="text-2xl font-extrabold text-slate-900">Experience Meta-Compliant Triage Live</h3>
          <p className="text-xs text-slate-600 max-w-lg mx-auto">
            Test how casual resident chatter without @Helpdesk is automatically ignored while service requests are synthesized cleanly.
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-3 rounded-xl transition shadow-2xs"
          >
            <span>Enter Secretary Triage Dashboard</span>
            <ArrowRight className="w-4 h-4 text-emerald-400" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 py-6 px-6 text-center text-xs text-slate-500 font-mono">
        samanvaya.ai • Meta WhatsApp API Compliance & Privacy Architecture
      </footer>

    </div>
  );
}
