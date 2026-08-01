import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header.jsx';
import RawFeed from '../components/RawFeed.jsx';
import AIView from '../components/AIView.jsx';
import RawMessagesModal from '../components/RawMessagesModal.jsx';
import MessageSimulator from '../components/MessageSimulator.jsx';

export default function Dashboard() {
  const [triageData, setTriageData] = useState({
    stats: { totalIngested: 0, processedCount: 0, ignoredCount: 0, emergencyCount: 0 },
    emergencyAlerts: [],
    clusteredTickets: [],
    rawFeed: []
  });

  const [selectedTicketForRaw, setSelectedTicketForRaw] = useState(null);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // Fetch current triage data from Express backend
  const fetchTriageData = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch('/api/triage-data');
      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setTriageData({
          stats: data.stats || {},
          emergencyAlerts: data.emergencyAlerts || [],
          clusteredTickets: data.clusteredTickets || [],
          rawFeed: data.rawFeed || []
        });
        setError(null);
      }
    } catch (err) {
      console.error('Failed to fetch triage data from backend:', err);
      setError('Could not connect to backend triage server on port 3001.');
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchTriageData();
    const interval = setInterval(fetchTriageData, 5000);
    return () => clearInterval(interval);
  }, [fetchTriageData]);

  const handleSendMessage = async (messagePayload) => {
    try {
      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(messagePayload)
      });
      const data = await response.json();
      if (data.success) {
        fetchTriageData();
      }
    } catch (err) {
      console.error('Error simulating message:', err);
    }
  };

  const handleResolveEmergency = async (alertId) => {
    try {
      const response = await fetch('/api/resolve-emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alertId })
      });
      const data = await response.json();
      if (data.success) {
        fetchTriageData();
      }
    } catch (err) {
      console.error('Error resolving emergency:', err);
    }
  };

  const handleResetData = async () => {
    try {
      const response = await fetch('/api/reset', { method: 'POST' });
      const data = await response.json();
      if (data.success) {
        fetchTriageData();
      }
    } catch (err) {
      console.error('Error resetting data:', err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Top Header Navigation */}
      <Header
        stats={triageData.stats}
        onRefresh={fetchTriageData}
        onReset={handleResetData}
        onOpenSimulator={() => setIsSimulatorOpen(true)}
        isRefreshing={isRefreshing}
      />

      {error && (
        <div className="bg-rose-50 border-b border-rose-200 text-rose-800 text-xs px-4 py-2 text-center font-medium">
          ⚠️ Connection Warning: {error} (Ensure backend server is running on port 3001)
        </div>
      )}

      {/* Main Dual-Column Split Screen View */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
        
        {/* LEFT COLUMN: THE NOISE (Raw WhatsApp Feed - 5 Columns) */}
        <section className="lg:col-span-5 h-[calc(100vh-6.5rem)]">
          <RawFeed
            messages={triageData.rawFeed}
            onOpenSimulator={() => setIsSimulatorOpen(true)}
          />
        </section>

        {/* RIGHT COLUMN: THE SYNTHESIS (AI Triage View - 7 Columns) */}
        <section className="lg:col-span-7 h-[calc(100vh-6.5rem)]">
          <AIView
            tickets={triageData.clusteredTickets}
            emergencyAlerts={triageData.emergencyAlerts}
            onViewRawFeed={(ticket) => setSelectedTicketForRaw(ticket)}
            onResolveEmergency={handleResolveEmergency}
          />
        </section>

      </main>

      {/* Trust Verification Modal ("View Raw Feed") */}
      {selectedTicketForRaw && (
        <RawMessagesModal
          ticket={selectedTicketForRaw}
          onClose={() => setSelectedTicketForRaw(null)}
        />
      )}

      {/* Live WhatsApp Simulator Modal */}
      {isSimulatorOpen && (
        <MessageSimulator
          onClose={() => setIsSimulatorOpen(false)}
          onSendMessage={handleSendMessage}
        />
      )}

    </div>
  );
}
