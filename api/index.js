import express from 'express';
import cors from 'cors';
import { parseWebhookMessage } from '../server/services/webhookParser.js';
import { evaluateEmergency } from '../server/services/emergencyEngine.js';
import { clusterMessages } from '../server/services/clusteringEngine.js';
import { INITIAL_MOCK_MESSAGES } from '../server/mockData.js';

const app = express();
app.use(cors());
app.use(express.json());

// In-memory data store for live prototype demo
let rawFeedStore = [];
let processedMessages = [];
let emergencyAlerts = [];

function initializeStore() {
  rawFeedStore = [];
  processedMessages = [];
  emergencyAlerts = [];

  INITIAL_MOCK_MESSAGES.forEach(msg => {
    ingestMessagePayload(msg);
  });
}

function ingestMessagePayload(payload) {
  const parsed = parseWebhookMessage(payload);
  rawFeedStore.unshift(parsed);

  if (!parsed.isHelpdeskTagged) {
    return { status: 'IGNORED', reason: 'Missing @Helpdesk tag' };
  }

  const emergencyEval = evaluateEmergency(parsed);
  parsed.isEmergency = emergencyEval.isEmergency;

  if (emergencyEval.isEmergency) {
    const alert = {
      alertId: `EMG_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      title: emergencyEval.emergencyType,
      keyword: emergencyEval.keyword,
      severity: emergencyEval.severity,
      location: `${parsed.tower} - Flat ${parsed.flat}`,
      reporter: parsed.sender,
      timestamp: parsed.timestamp,
      rawMessage: parsed.rawText,
      status: 'ACTIVE_EMERGENCY'
    };
    emergencyAlerts.unshift(alert);
    processedMessages.push(parsed);
    return { status: 'EMERGENCY_TRIGGERED', alert };
  }

  processedMessages.push(parsed);
  return { status: 'PROCESSED', message: parsed };
}

initializeStore();

app.post('/webhook', (req, res) => {
  const payload = req.body;
  if (!payload || !payload.text) {
    return res.status(400).json({ error: 'Invalid WhatsApp payload format.' });
  }
  const result = ingestMessagePayload(payload);
  const clusteredTickets = clusterMessages(processedMessages);
  return res.status(200).json({
    success: true,
    result,
    summary: {
      totalRawMessages: rawFeedStore.length,
      activeEmergencies: emergencyAlerts.length,
      clusteredTicketsCount: clusteredTickets.length
    }
  });
});

app.get('/api/triage-data', (req, res) => {
  const clusteredTickets = clusterMessages(processedMessages);
  const complianceStats = {
    totalIngested: rawFeedStore.length,
    processedCount: processedMessages.length,
    ignoredCount: rawFeedStore.filter(m => !m.isHelpdeskTagged).length,
    emergencyCount: emergencyAlerts.length
  };
  res.json({
    success: true,
    stats: complianceStats,
    emergencyAlerts,
    clusteredTickets,
    rawFeed: rawFeedStore
  });
});

app.post('/api/simulate', (req, res) => {
  const { sender, flat, tower, text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Message text is required.' });
  }
  const payload = {
    id: `sim_${Date.now()}`,
    sender: sender || 'Live Tester',
    flat: flat || '102',
    tower: tower || 'Tower B',
    text: text.trim(),
    timestamp: new Date().toISOString()
  };
  const result = ingestMessagePayload(payload);
  const clusteredTickets = clusterMessages(processedMessages);
  res.json({
    success: true,
    result,
    updatedStats: {
      totalMessages: rawFeedStore.length,
      totalTickets: clusteredTickets.length
    }
  });
});

app.post('/api/resolve-emergency', (req, res) => {
  const { alertId } = req.body;
  emergencyAlerts = emergencyAlerts.filter(a => a.alertId !== alertId);
  res.json({ success: true, remainingEmergencies: emergencyAlerts.length });
});

app.post('/api/reset', (req, res) => {
  initializeStore();
  res.json({ success: true, message: 'Store reset to default mock WhatsApp messages.' });
});

export default app;
