# samanvaya.ai - WhatsApp Group Synthesizer for RWA Secretary

**samanvaya.ai** is a silent backend intent-clustering engine and triage dashboard engineered for Resident Welfare Association (RWA) Secretaries managing 200+ flat residential societies.

It ingests chaotic WhatsApp group messages, enforces Meta privacy compliance by parsing only `@Helpdesk` tagged requests, bypasses queues for life-safety emergency regex triggers, and synthesizes noisy maintenance complaints into high-clarity actionable tickets.

---

## Key Technical Features

1. **Meta Compliance Filter (`@Helpdesk`)**: Ignores casual resident chatter without `@Helpdesk` tag to protect privacy in large group chats.
2. **Emergency Regex Bypass Layer**: Intercepts life-safety keywords (`fire`, `smoke`, `sparks`, `blood`, `police`, `gas leak`) to immediately trigger **Level 1 Emergency Alerts**.
3. **Intent Clustering Engine**: Automatically clusters multiple complaints (e.g. 5 residents reporting Tower B elevator failure) into a single aggregated issue card with volume counts.
4. **Trust Verification ("View Raw Feed")**: Secretary can expand any clustered ticket to inspect the exact, unedited source WhatsApp messages.
5. **Utilitarian Dashboard Design**: Split-screen view ("The Noise" vs "The Synthesis") with strictly clean UI (no start/end date clutter).

---

## Directory Structure

```
samanvaya.ai/
├── server/                    # Node.js / Express Webhook Backend Engine (Port 3001)
│   ├── package.json
│   ├── server.js              # Webhook endpoint & API routing
│   ├── mockData.js            # Initial dataset of 15 WhatsApp messages
│   └── services/
│       ├── webhookParser.js   # @Helpdesk compliance filter
│       ├── emergencyEngine.js # Regex emergency bypass evaluator
│       └── clusteringEngine.js# Deterministic intent clustering algorithm
├── client/                    # Vite + React + Tailwind CSS Dashboard (Port 5173)
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── index.html
│   └── src/
│       ├── App.jsx            # Dual-column split screen core
│       └── components/
│           ├── Header.jsx shadow & metrics bar
│           ├── RawFeed.jsx (The Noise)
│           ├── AIView.jsx (The Synthesis)
│           ├── TicketCard.jsx (Clustered Ticket + Volume Badge)
│           ├── EmergencyCard.jsx (Level 1 Emergency Banner)
│           ├── RawMessagesModal.jsx (Trust Verification View)
│           └── MessageSimulator.jsx (Live Demo WhatsApp Simulator)
└── README.md
```

---

## Quickstart Run Instructions

Follow these exact steps to launch both the backend webhook server and frontend dashboard locally for your live demo:

### Step 1: Install Backend Dependencies & Start Server

Open Terminal 1:

```bash
cd server
npm install
npm start
```

*The backend server will launch at `http://localhost:3001`.*

### Step 2: Install Frontend Dependencies & Start Dashboard

Open Terminal 2:

```bash
cd client
npm install
npm run dev
```

*The React dashboard will launch at `http://localhost:5173`.*

---

## Live Demo Walkthrough Steps

1. Open `http://localhost:5173` in your browser.
2. Observe the **Dual-Column Layout**:
   - **Left ("The Noise")**: 15 pre-loaded raw WhatsApp messages. Notice how casual chatter without `@Helpdesk` is tagged `IGNORED`.
   - **Right ("The Synthesis")**: Level 1 Emergency Alert for Tower B Smoke/Fire & Clustered Ticket Card showing **"5 Residents Reporting"** for Tower B Elevator Failure.
3. Click **"View Raw Feed"** on the Elevator Failure card to open the **Trust Verification Modal** showcasing the exact 5 unedited resident messages.
4. Click **"Simulate WhatsApp"** in the top navigation bar to send custom test messages in real-time (e.g. test `@Helpdesk lift broken` or `@Helpdesk FIRE IN TOWER A`).
5. Click **"Reset Demo"** anytime to restore the default dataset.
