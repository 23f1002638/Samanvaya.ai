/**
 * Intent Clustering Engine
 * Ingests @Helpdesk non-emergency messages and clusters them into actionable triage tickets.
 * Aggregates volume, impacted flats/towers, priority level, and stores raw source messages for Trust Verification.
 */

const INTENT_RULES = [
  {
    category: "Lift / Elevator",
    id: "lift_outage",
    title: "Elevator Service Interruption",
    regex: /(lift|elevator|stuck|making noise|doors not opening|shaking|grinding sound)/i,
    defaultPriority: "HIGH",
    icon: "arrow-up-down"
  },
  {
    category: "Water Supply",
    id: "water_issue",
    title: "Water Tank / Supply Failure",
    regex: /(water|no water|tank|pipe|leak|tap|pressure|dirty water|overhead tank)/i,
    defaultPriority: "HIGH",
    icon: "droplet"
  },
  {
    category: "Electricity & Power",
    id: "power_outage",
    title: "Power Backup & Voltage Outage",
    regex: /(power|electricity|generator|backup|voltage|phase|tripped|mcb)/i,
    defaultPriority: "MEDIUM",
    icon: "zap"
  },
  {
    category: "Security & Gate",
    id: "security_gate",
    title: "Gate Security & Visitor Management",
    regex: /(gate|security|guard|visitor|intercom|parking|blocked|car|boom barrier)/i,
    defaultPriority: "MEDIUM",
    icon: "shield"
  },
  {
    category: "Noise & Disturbance",
    id: "noise_complaint",
    title: "Excessive Noise & Disturbance",
    regex: /(noise|music|loud|party|shouting|drilling|construction|barking)/i,
    defaultPriority: "LOW",
    icon: "volume-2"
  }
];

export function clusterMessages(messages) {
  // Only process @Helpdesk tagged messages that are NOT emergencies
  const validMessages = messages.filter(m => m.isHelpdeskTagged && !m.isEmergency);

  const clusters = {};

  validMessages.forEach(msg => {
    let matchedRule = INTENT_RULES.find(rule => rule.regex.test(msg.cleanedContent));

    // Fallback cluster for uncategorized maintenance requests
    if (!matchedRule) {
      matchedRule = {
        category: "General Maintenance",
        id: "general_maint",
        title: "Unclassified Maintenance Request",
        defaultPriority: "MEDIUM",
        icon: "wrench"
      };
    }

    // Secondary sub-grouping key by location (e.g. Tower B, Block 3, Basement)
    const locationMatch = msg.cleanedContent.match(/(Tower [A-Z]|Block [A-Z0-9]+|Phase [0-9]|Basement|Clubhouse|Gym)/i);
    const subLocation = locationMatch ? locationMatch[0] : msg.tower || 'Society-Wide';
    
    const clusterKey = `${matchedRule.id}_${subLocation.toLowerCase().replace(/\s+/g, '_')}`;

    if (!clusters[clusterKey]) {
      clusters[clusterKey] = {
        clusterId: clusterKey,
        issue: subLocation !== 'Society-Wide' ? `${subLocation} - ${matchedRule.title}` : matchedRule.title,
        category: matchedRule.category,
        subLocation: subLocation,
        count: 0,
        priority: matchedRule.defaultPriority,
        icon: matchedRule.icon,
        impactedResidents: [],
        impactedFlats: [],
        towers: new Set(),
        firstReportedAt: msg.timestamp,
        latestReportedAt: msg.timestamp,
        raw_messages: []
      };
    }

    const cluster = clusters[clusterKey];
    cluster.count += 1;
    
    if (!cluster.impactedResidents.includes(msg.sender)) {
      cluster.impactedResidents.push(msg.sender);
    }
    
    if (msg.flat && !cluster.impactedFlats.includes(msg.flat)) {
      cluster.impactedFlats.push(msg.flat);
    }
    
    if (msg.tower) {
      cluster.towers.add(msg.tower);
    }

    if (new Date(msg.timestamp) > new Date(cluster.latestReportedAt)) {
      cluster.latestReportedAt = msg.timestamp;
    }

    // Append to raw messages array for Trust Verification view
    cluster.raw_messages.push({
      id: msg.id,
      sender: msg.sender,
      flat: msg.flat,
      tower: msg.tower,
      rawText: msg.rawText,
      timestamp: msg.timestamp
    });
  });

  // Convert towers Set to array and calculate escalated priority based on complaint volume
  return Object.values(clusters).map(c => {
    const towersArray = Array.from(c.towers);
    let finalPriority = c.priority;

    // Escalation logic: If >= 4 residents complain about the same issue, elevate priority to CRITICAL
    if (c.count >= 4) {
      finalPriority = "CRITICAL";
    }

    return {
      ...c,
      towers: towersArray,
      priority: finalPriority
    };
  }).sort((a, b) => b.count - a.count); // Sort by highest complaint count first
}
