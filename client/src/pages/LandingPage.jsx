import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2, MessageSquare, AlertTriangle, Layers } from 'lucide-react';

const CHAOTIC_STRINGS = [
  "@Helpdesk lift is stuck Tower B!",
  "No water in Block C since morning!",
  "Unknown car blocking slot A-105",
  "@Helpdesk FIRE IN ELECTRICAL SHAFT!",
  "Generator tripped phase 2 floor 5",
  "Loud music playing in flat 402!",
  "@Helpdesk lift doors grinding noise",
  "Anyone seen my blue water bottle?",
  "@Helpdesk overhead tank leaking",
  "Boom barrier Gate 1 guard missing",
  "Good morning flat owners!",
  "@Helpdesk elevator shaking floor 8"
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans relative overflow-hidden bg-grid-pattern-light selection:bg-emerald-500 selection:text-white">
      
      {/* AMBIENT FLOATING CHAOTIC TEXT STRINGS (The Chaos State) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {CHAOTIC_STRINGS.map((text, idx) => {
          const initialX = (idx % 2 === 0 ? -80 : 80) + (idx * 30);
          const initialY = (idx * 55) % 550;
          const duration = 14 + (idx % 4) * 3;

          return (
            <motion.div
              key={idx}
              initial={{ x: initialX, y: initialY, opacity: 0.4 }}
              animate={{
                x: [initialX, initialX + (idx % 2 === 0 ? 120 : -120), initialX],
                y: [initialY, initialY + 35, initialY],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="absolute font-mono text-xs text-slate-500 bg-white/80 px-3 py-1.5 rounded-full border border-slate-200/80 shadow-2xs backdrop-blur-xs whitespace-nowrap"
            >
              <span className="text-slate-400">#whatsapp</span> {text}
            </motion.div>
          );
        })}
      </div>

      {/* Top Marketing Navigation */}
      <nav className="relative z-20 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        
        {/* CLICKABLE BRAND LOGO */}
        <Link to="/" className="flex items-center gap-3 group cursor-pointer" title="Go to Samanvaya.ai Home">
          <div className="h-9 w-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-base shadow-2xs group-hover:bg-slate-800 transition">
            S
          </div>
          <div>
            <span className="font-bold text-base tracking-tight text-slate-900 font-mono group-hover:text-emerald-700 transition">
              samanvaya<span className="text-emerald-600">.ai</span>
            </span>
            <span className="ml-2 text-[11px] bg-slate-200/70 text-slate-700 px-2 py-0.5 rounded-md font-medium border border-slate-300">
              RWA SaaS
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 text-xs text-slate-600 font-medium">
            <Link to="/features" className="hover:text-slate-900 transition">Features</Link>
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

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Value Prop & Copy (7 Columns) */}
        <div className="lg:col-span-7 space-y-7">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Built for 200+ Flat Resident Welfare Associations</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-slate-900 leading-none">
              Quiet the Chaos.
            </h1>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-500">
              Manage the Community.
            </h2>
          </div>

          <p className="text-base sm:text-lg text-slate-600 max-w-xl font-normal leading-relaxed">
            Samanvaya.ai is a silent, backend intent-clustering engine for RWA Secretaries. It ingests chaotic WhatsApp group messages, filters Meta privacy compliance, intercepts emergency safety risks, and synthesizes noisy complaints into prioritized operational triage.
          </p>

          {/* Call to Action Button */}
          <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-base px-7 py-3.5 rounded-xl transition shadow-md border border-slate-900"
            >
              <span>Enter Secretary Dashboard</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-emerald-400" />
            </Link>

            <Link
              to="/compliance"
              className="text-xs text-slate-600 hover:text-slate-900 flex items-center gap-1.5 font-medium transition"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Meta WhatsApp API Compliant Architecture</span>
            </Link>
          </div>

          {/* Quick Metrics */}
          <div className="pt-6 grid grid-cols-3 gap-6 border-t border-slate-200/80">
            <div>
              <span className="text-2xl font-bold text-slate-900 font-mono">200+</span>
              <span className="block text-xs text-slate-500">Flats Managed</span>
            </div>
            <div>
              <span className="text-2xl font-bold text-emerald-700 font-mono">0ms</span>
              <span className="block text-xs text-slate-500">Emergency Override</span>
            </div>
            <div>
              <span className="text-2xl font-bold text-slate-900 font-mono">85%</span>
              <span className="block text-xs text-slate-500">Noise Reduction</span>
            </div>
          </div>

        </div>

        {/* Right Floating Glassmorphic Transformation Card (5 Columns) */}
        <div className="lg:col-span-5 relative">
          
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xl space-y-4"
          >
            
            {/* Card Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-xs font-mono text-slate-700 font-bold">SYNTHESIS ENGINE</span>
              </div>
              <span className="text-[11px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-mono font-medium border border-emerald-200">
                CHAOS ➔ CLARITY
              </span>
            </div>

            {/* Ingestion Visualizer */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-slate-600">
                <span className="flex items-center gap-1 font-medium">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  Ingesting WhatsApp Feed...
                </span>
                <span className="text-emerald-700 font-bold font-mono">5 Messages Absorbed</span>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] text-slate-700 bg-white px-2 py-1 rounded border border-slate-200 font-mono truncate">
                  <span className="text-slate-400">Manoj:</span> "@Helpdesk lift in Tower B is grinding..."
                </div>
                <div className="text-[11px] text-slate-700 bg-white px-2 py-1 rounded border border-slate-200 font-mono truncate">
                  <span className="text-slate-400">Priya:</span> "@Helpdesk elevator stuck floor 8..."
                </div>
              </div>
            </div>

            {/* Arrow Transformation Divider */}
            <div className="flex items-center justify-center">
              <div className="h-6 w-6 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200 text-xs font-bold">
                ↓
              </div>
            </div>

            {/* Synthesized Ticket Result Card */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
              
              <div className="flex items-center justify-between">
                <span className="bg-rose-50 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded border border-rose-200 uppercase">
                  HIGH PRIORITY CLUSTER
                </span>
                <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs px-2.5 py-1 rounded-md">
                  5 Residents Reporting
                </span>
              </div>

              <div>
                <h4 className="font-bold text-sm text-slate-900">
                  Tower B - Elevator Service Interruption
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Flats Affected: <span className="font-mono text-slate-800 font-medium">601, 803, 1102, 301, 904</span>
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="text-slate-400 italic">Synthesized from 5 unedited msgs</span>
                <span className="text-emerald-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Clustered
                </span>
              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* FEATURE HIGHLIGHTS & NAVIGATION */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-16 border-t border-slate-200/80">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Engineered for Society Governance</h2>
          <p className="text-xs text-slate-500">
            Designed specifically for RWA Secretaries who need operational clarity without invading resident privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <Link to="/compliance" className="group bg-white p-5 rounded-xl border border-slate-200/80 shadow-2xs space-y-2.5 hover:border-slate-300 transition">
            <div className="p-2 w-fit rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition">Meta Compliance Filter</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Explicitly ignores messages that do not start with <code className="text-emerald-800 bg-slate-100 px-1 py-0.5 rounded font-mono font-semibold">@Helpdesk</code>. Safeguards privacy in 200+ resident society WhatsApp groups.
            </p>
            <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-semibold pt-1">
              Read Compliance Specs <ArrowRight className="w-3 h-3" />
            </span>
          </Link>

          <Link to="/features" className="group bg-white p-5 rounded-xl border border-slate-200/80 shadow-2xs space-y-2.5 hover:border-slate-300 transition">
            <div className="p-2 w-fit rounded-lg bg-rose-50 text-rose-700 border border-rose-200">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-rose-700 transition">Regex Emergency Bypass</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Life-safety keywords (<code className="text-rose-700 font-mono font-semibold">fire, smoke, sparks, blood</code>) instantly override queues and trigger Level 1 Emergency Alerts with zero delay.
            </p>
            <span className="inline-flex items-center gap-1 text-xs text-rose-700 font-semibold pt-1">
              Explore Emergency Features <ArrowRight className="w-3 h-3" />
            </span>
          </Link>

          <Link to="/features" className="group bg-white p-5 rounded-xl border border-slate-200/80 shadow-2xs space-y-2.5 hover:border-slate-300 transition">
            <div className="p-2 w-fit rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-slate-700 transition">Trust Verification Proof</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every synthesized ticket card features a "View Raw Feed" button, allowing Secretaries to inspect the exact unedited source WhatsApp messages.
            </p>
            <span className="inline-flex items-center gap-1 text-xs text-slate-800 font-semibold pt-1">
              See Proof Capabilities <ArrowRight className="w-3 h-3" />
            </span>
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-slate-200/80 py-6 px-6 text-center text-xs text-slate-500 font-mono">
        samanvaya.ai • RWA Secretary Intent-Clustering Engine Prototype
      </footer>

    </div>
  );
}
