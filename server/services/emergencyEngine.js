/**
 * Emergency Regex Bypass Engine (Level 1 Safety Layer)
 * Evaluates messages BEFORE intent clustering.
 * Life-safety keywords immediately flag the message as Level 1 Emergency.
 */

const EMERGENCY_REGEX = /(\bfire\b|\bsmoke\b|\bsparks?\b|\bblood\b|\bpolice\b|\belectric shock\b|\bgas leak\b|\bshort circuit\b|\bexplosion\b|\bambulance\b|\bstructure break\b|\bcollapse\b)/i;

export function evaluateEmergency(parsedMessage) {
  if (!parsedMessage.isHelpdeskTagged) {
    return { isEmergency: false };
  }

  const match = parsedMessage.rawText.match(EMERGENCY_REGEX);

  if (match) {
    const matchedKeyword = match[0].toUpperCase();
    return {
      isEmergency: true,
      emergencyType: getEmergencyType(matchedKeyword),
      keyword: matchedKeyword,
      severity: 'LEVEL_1_CRITICAL',
      detectedAt: new Date().toISOString()
    };
  }

  return { isEmergency: false };
}

function getEmergencyType(keyword) {
  switch (keyword.toLowerCase()) {
    case 'fire':
    case 'smoke':
    case 'sparks':
    case 'spark':
    case 'short circuit':
    case 'explosion':
      return 'FIRE & ELECTRICAL HAZARD';
    case 'gas leak':
      return 'HAZARDOUS GAS LEAK';
    case 'blood':
    case 'ambulance':
    case 'electric shock':
      return 'MEDICAL & LIFE SAFETY EMERGENCY';
    case 'police':
      return 'SECURITY & POLICE ALERT';
    default:
      return 'CRITICAL SAFETY HAZARD';
  }
}
