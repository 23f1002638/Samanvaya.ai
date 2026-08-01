/**
 * Mock Dataset of WhatsApp Group Messages
 * Contains 15 realistic messages for the Resident Welfare Association (RWA) Secretary
 * Ingests a mix of:
 * - Casual non-@Helpdesk chatter (Meta compliance test -> IGNORED)
 * - Level 1 Safety Emergency Regex matches (Bypass -> Emergency Alert)
 * - Lift outage complaints (5 distinct users -> Clustered Lift Ticket)
 * - Water pressure complaints (3 distinct users -> Clustered Water Ticket)
 * - Security / Gate complaints (2 distinct users -> Clustered Gate Ticket)
 */

export const INITIAL_MOCK_MESSAGES = [
  // --- IGNORED MESSAGES (Meta Compliance Filter Test) ---
  {
    id: "msg_001",
    sender: "Ramesh Sharma",
    flat: "101",
    tower: "Tower A",
    text: "Good morning everyone! Happy Sunday to all society members.",
    timestamp: "2026-07-31T08:15:00Z"
  },
  {
    id: "msg_002",
    sender: "Sunita Verma",
    flat: "304",
    tower: "Tower B",
    text: "Does anyone have the number of the laundry guy?",
    timestamp: "2026-07-31T08:22:00Z"
  },
  {
    id: "msg_003",
    sender: "Amitabh Sen",
    flat: "502",
    tower: "Tower C",
    text: "Found a blue water bottle in the kids play area. Please collect from gate 2 guard.",
    timestamp: "2026-07-31T08:30:00Z"
  },

  // --- LEVEL 1 EMERGENCY (Regex Emergency Bypass Test) ---
  {
    id: "msg_004",
    sender: "Vikram Malhotra",
    flat: "402",
    tower: "Tower B",
    text: "@Helpdesk FIRE AND SMOKE DETECTED IN TOWER B BASEMENT ELECTRICAL ROOM! SEND SECURITY IMMEDIATELY!",
    timestamp: "2026-07-31T09:05:00Z"
  },

  // --- CLUSTER 1: LIFT OUTAGE (5 Complaints for Tower B Elevator) ---
  {
    id: "msg_005",
    sender: "Manoj Kumar",
    flat: "601",
    tower: "Tower B",
    text: "@Helpdesk the lift in Tower B is making a weird grinding noise and stopped at 4th floor.",
    timestamp: "2026-07-31T08:45:00Z"
  },
  {
    id: "msg_006",
    sender: "Priya Nair",
    flat: "803",
    tower: "Tower B",
    text: "@Helpdesk Tower B elevator is completely stuck on floor 8. Delivery person is inside!",
    timestamp: "2026-07-31T08:48:00Z"
  },
  {
    id: "msg_007",
    sender: "Deepak Joshi",
    flat: "1102",
    tower: "Tower B",
    text: "@Helpdesk Tower B lift doors are not opening. We had to take the stairs from floor 11.",
    timestamp: "2026-07-31T08:52:00Z"
  },
  {
    id: "msg_008",
    sender: "Kavita Reddy",
    flat: "301",
    tower: "Tower B",
    text: "@Helpdesk lift in Tower B is not working at all. Senior citizens are stranded downstairs.",
    timestamp: "2026-07-31T08:55:00Z"
  },
  {
    id: "msg_009",
    sender: "Rajesh Gupta",
    flat: "904",
    tower: "Tower B",
    text: "@Helpdesk Lift 2 Tower B is broken and shaking violently. Please fix urgently!",
    timestamp: "2026-07-31T09:00:00Z"
  },

  // --- CLUSTER 2: WATER SUPPLY FAILURE (3 Complaints for Block C / Overhead Tank) ---
  {
    id: "msg_010",
    sender: "Ananya Roy",
    flat: "202",
    tower: "Block C",
    text: "@Helpdesk no water supply in Block C since 7 AM today.",
    timestamp: "2026-07-31T07:45:00Z"
  },
  {
    id: "msg_011",
    sender: "Sanjay Singhania",
    flat: "403",
    tower: "Block C",
    text: "@Helpdesk low water pressure in tap and overhead tank seems empty in Block C.",
    timestamp: "2026-07-31T08:10:00Z"
  },
  {
    id: "msg_012",
    sender: "Meera Deshmukh",
    flat: "701",
    tower: "Block C",
    text: "@Helpdesk water leak in main pipeline supply to Block C floor 7.",
    timestamp: "2026-07-31T08:25:00Z"
  },

  // --- CLUSTER 3: GATE & PARKING SECURITY (2 Complaints) ---
  {
    id: "msg_013",
    sender: "Gaurav Mehta",
    flat: "105",
    tower: "Tower A",
    text: "@Helpdesk unknown visitor car parked illegally in slot A-105 blocking my vehicle.",
    timestamp: "2026-07-31T08:00:00Z"
  },
  {
    id: "msg_014",
    sender: "Neha Kapoor",
    flat: "206",
    tower: "Tower A",
    text: "@Helpdesk gate guard not checking visitor entry at boom barrier Gate 1.",
    timestamp: "2026-07-31T08:35:00Z"
  },

  // --- CLUSTER 4: POWER BACKUP (1 Complaint) ---
  {
    id: "msg_015",
    sender: "Tushar Bansal",
    flat: "504",
    tower: "Tower C",
    text: "@Helpdesk generator backup power tripped on 5th floor phase 2.",
    timestamp: "2026-07-31T08:40:00Z"
  }
];
