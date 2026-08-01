import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, Layers, AlertTriangle, Users, Cpu, Eye, CheckCircle2, Building2, Radio } from 'lucide-react';

export default function FeaturesPage() {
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
              Platform Features
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 text-xs text-slate-600 font-medium">
            <Link to="/features" className="text-slate-900 font-semibold underline">Features</Link>
            <Link to="/compliance" className="hover:text-slate-900 transition">Meta Compliance</Link>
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
          <Cpu className="w-3.5 h-3.5 text-emerald-600" />
          <span>Core Capabilities & Engine Architecture</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-3xl mx-auto">
          Engineered for Society Governance & Operational Clarity
        </h1>
        <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Discover how Samanvaya.ai transforms chaotic 200-flat WhatsApp group messages into a streamlined, high-clarity triage system for RWA Secretaries.
        </p>
      </section>

      {/* Feature Grid */}
      <section className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Feature 1 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="p-3 w-fit rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Layers className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">1. Silent Intent-Clustering Engine</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Ingests raw resident complaints and groups them by normalized intent and sub-location. For example, if 5 different residents report elevator door issues in Tower B, the engine aggregates them into a single ticket card displaying <strong>"5 Residents Reporting"</strong>.
          </p>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 text-xs font-mono text-slate-700 space-y-1">
            <span className="text-slate-400 block text-[10px] uppercase font-bold font-sans">Supported Intent Categories:</span>
            <div>• Elevator / Lift Service Interruption</div>
            <div>• Water Supply & Tank Leaks</div>
            <div>• Power Backup & Voltage Phase Outage</div>
            <div>• Gate Security & Unauthorized Parking</div>
            <div>• Noise & Public Disturbance</div>
          </div>
        </div>

        {/* Feature 2 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="p-3 w-fit rounded-xl bg-rose-50 text-rose-700 border border-rose-200">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">2. Emergency Regex Bypass Layer</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Life-safety keywords (such as <code className="text-rose-700 font-mono font-semibold">fire, smoke, sparks, blood, police, gas leak</code>) immediately trigger direct emergency overrides. These alerts bypass standard clustering queues to display prominent Level 1 Emergency Cards.
          </p>
          <div className="bg-rose-50/60 p-3 rounded-lg border border-rose-200/80 text-xs text-slate-800 space-y-1.5">
            <span className="text-rose-800 font-bold block">Integrated Executive Actions:</span>
            <div className="flex items-center gap-2">
              <span className="bg-rose-600 text-white px-2 py-0.5 rounded text-[11px] font-semibold">Dispatch Security Guard</span>
              <span className="border border-rose-300 text-rose-700 px-2 py-0.5 rounded text-[11px] font-semibold">Broadcast Emergency SMS</span>
            </div>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="p-3 w-fit rounded-xl bg-slate-100 text-slate-800 border border-slate-200">
            <Eye className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">3. Trust Verification Proof ("View Raw Feed")</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            To eliminate AI hallucination doubts during committee meetings, every ticket card features a <strong>"View Raw Feed"</strong> button. Clicking it opens a modal displaying the exact unedited source WhatsApp messages sent by residents.
          </p>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 text-xs text-slate-700 flex items-center justify-between">
            <span>Verified Source Proof Modal</span>
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> 100% Unedited Proof
            </span>
          </div>
        </div>

        {/* Feature 4 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="p-3 w-fit rounded-xl bg-blue-50 text-blue-700 border border-blue-200">
            <Users className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">4. Automated Priority Escalation Algorithm</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Tickets automatically escalate from <code className="text-blue-700 bg-slate-100 px-1 py-0.5 rounded font-semibold">MEDIUM</code> to <code className="text-rose-700 bg-rose-50 px-1 py-0.5 rounded font-bold">CRITICAL</code> when the complaint volume reaches threshold (&gt;= 4 residents reporting), ensuring high-impact society issues are addressed immediately.
          </p>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 text-xs text-slate-700 font-mono">
            Count &gt;= 4 Residents ➔ Priority = CRITICAL
          </div>
        </div>

      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center space-y-4">
          <h3 className="text-2xl font-extrabold text-slate-900">Ready to Experience Samanvaya.ai in Action?</h3>
          <p className="text-xs text-slate-600 max-w-lg mx-auto">
            Test live webhook message simulations, view the dual-column feed, and inspect clustered triage tickets.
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
        samanvaya.ai • Features & Engine Capabilities
      </footer>

    </div>
  );
}
