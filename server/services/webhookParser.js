/**
 * Webhook Parser & @Mention Compliance Filter
 * Meta WhatsApp Business API Compliance Pivot:
 * To safeguard privacy in massive 200+ resident society groups,
 * backend explicitly IGNORES any message that does NOT start with @Helpdesk.
 */

export function parseWebhookMessage(payload) {
  const { id, sender, flat, tower, text, timestamp } = payload;

  const trimmedText = (text || '').trim();
  
  // Case-insensitive regex check for @Helpdesk prefix
  const helpdeskRegex = /^@Helpdesk\b/i;
  const isHelpdeskTagged = helpdeskRegex.test(trimmedText);

  // Clean raw text stripped of @Helpdesk trigger keyword
  const cleanedContent = trimmedText.replace(/^@Helpdesk\b\s*/i, '').trim();

  return {
    id: id || `msg_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    sender: sender || 'Unknown Resident',
    flat: flat || 'N/A',
    tower: tower || 'Tower A',
    rawText: trimmedText,
    cleanedContent,
    timestamp: timestamp || new Date().toISOString(),
    isHelpdeskTagged,
    status: isHelpdeskTagged ? 'PROCESSED' : 'IGNORED'
  };
}
