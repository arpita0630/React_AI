/**
 * @fileoverview AI Chat Service (Mock – No Backend)
 *
 * Simulates AI assistant responses using simple keyword pattern matching.
 * No network calls are made.
 *
 * @module services/aiService
 */

/** Simulate a realistic AI response delay */
const delay = (ms = 800) => new Promise((res) => setTimeout(res, ms));

// ---------------------------------------------------------------------------
// Mock AI response patterns
// ---------------------------------------------------------------------------

const INTENTS = {
  COMPLAINT: 'file_complaint',
  SCHEME: 'scheme_inquiry',
  STATUS: 'complaint_status',
  GREETING: 'greeting',
  HELP: 'help',
  GENERAL: 'general_inquiry',
};

const responses = {
  [INTENTS.GREETING]: [
    'Namaste! 🙏 I am Aavedan Saathi, your AI assistant for GovConnect. I can help you file complaints, find government schemes, and track your complaint status. How can I assist you today?',
    'Hello! Welcome to GovConnect. I\'m here to help you with filing grievances, exploring government schemes, and tracking complaint statuses. What do you need help with?',
  ],
  [INTENTS.HELP]: [
    'I can help you with:\n\n📝 **Filing a complaint** – Just describe your issue\n🔍 **Tracking complaint status** – Ask about your complaint by tracking ID\n🏛️ **Government schemes** – Ask about schemes you may be eligible for\n👤 **Profile updates** – I can guide you through updating your information\n\nWhat would you like to do?',
  ],
  [INTENTS.COMPLAINT]: [
    'I can help you file a complaint. To get started, please tell me:\n\n1. What is the issue? (e.g., road, water, electricity)\n2. Which state and district is it in?\n3. How urgent is it?\n\nOr you can directly go to the **Complaints** section and click **New Complaint**.',
    'To file a complaint, I\'ll need a few details. Could you describe the problem you\'re facing? Also, please mention your location (state and district) so I can route it to the correct department.',
  ],
  [INTENTS.SCHEME]: [
    'There are many government schemes you may be eligible for! Here are some popular ones:\n\n🏠 **PM Awas Yojana** – Affordable housing\n🏥 **Ayushman Bharat** – ₹5 lakh health coverage\n👨‍🌾 **PM Kisan** – ₹6,000/year for farmers\n💼 **Mudra Yojana** – Business loans up to ₹10 lakh\n\nVisit the **Schemes** section for full details and eligibility information.',
    'I can help you find schemes! Could you tell me your age, occupation, and state? This will help me identify the most relevant government schemes for you.',
  ],
  [INTENTS.STATUS]: [
    'To check the status of your complaint, please provide your **Tracking ID** (format: GC-YYYY-XXX). You can also visit **My Complaints** in the dashboard to see all your complaint statuses.',
    'Your complaint status can be tracked in the **My Complaints** section. If you have a Tracking ID, share it and I\'ll look it up for you.',
  ],
  [INTENTS.GENERAL]: [
    'Thank you for reaching out to GovConnect! I\'m here to help you with government services. Could you please provide more details about what you need assistance with?',
    'I understand your concern. For the best assistance, could you elaborate a bit more? I can help with complaints, government schemes, and service inquiries.',
    'I\'m here to help! GovConnect allows citizens to file complaints, track their resolution, and access information about government welfare schemes. What specifically can I assist you with today?',
  ],
};

/**
 * Detect intent from user message using simple keyword matching.
 */
const detectIntent = (message) => {
  const msg = message.toLowerCase();

  if (/hello|hi|namaste|hey|good morning|good evening/.test(msg)) {
    return INTENTS.GREETING;
  }
  if (/help|what can|how to use|guide|assist/.test(msg)) {
    return INTENTS.HELP;
  }
  if (
    /complaint|problem|issue|pothole|water|electricity|garbage|road|broken|not working|damaged/.test(msg)
  ) {
    return INTENTS.COMPLAINT;
  }
  if (/scheme|yojana|benefit|eligible|government scheme|subsidy|loan|pension|pm kisan/.test(msg)) {
    return INTENTS.SCHEME;
  }
  if (/status|track|tracking id|gc-|where is my|complaint number|update/.test(msg)) {
    return INTENTS.STATUS;
  }
  return INTENTS.GENERAL;
};

/**
 * Pick a random response from an array.
 */
const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ---------------------------------------------------------------------------
// Service Functions
// ---------------------------------------------------------------------------

/**
 * Sends a chat message to the mock AI assistant.
 *
 * @param {string} message - User query.
 * @param {string} sessionId - Conversation session UUID (unused in mock).
 * @param {Object|null} entities - Extra entities (unused in mock).
 * @returns {Promise<Object>} Mock AI response.
 */
export const sendChatMessage = async (message, sessionId, entities = null) => {
  await delay();

  const intent = detectIntent(message);
  const reply = pickRandom(responses[intent] || responses[INTENTS.GENERAL]);

  return {
    intent,
    reply,
    message: reply,
    session_id: sessionId,
    missing_fields: [],
    next_action: intent === INTENTS.COMPLAINT ? 'collect_details' : null,
    confidence: 0.85,
  };
};

/**
 * Get an email preview for the current grievance session (mock).
 */
export const getEmailPreview = async (sessionId) => {
  await delay(400);
  return {
    sender_email: 'citizen@govconnect.in',
    receiver_email: 'grievance@dept.gov.in',
    subject: 'New Citizen Grievance – GovConnect Platform',
    body_text:
      'Dear Sir/Madam,\n\nI am writing to bring to your attention a civic issue that requires immediate action...\n\n[Grievance details compiled from chat]\n\nThank you for your prompt attention to this matter.\n\nYours sincerely,\nCitizen via GovConnect',
    session_id: sessionId,
  };
};

/**
 * Dispatch grievance email (mock – always succeeds).
 */
export const sendGrievanceEmail = async (sessionId) => {
  await delay(600);
  return {
    success: true,
    message: 'Your grievance email has been dispatched to the concerned department. You will receive a tracking ID via SMS within 24 hours.',
    session_id: sessionId,
  };
};

const aiService = {
  sendChatMessage,
  getEmailPreview,
  sendGrievanceEmail,
};

export default aiService;
