import { apiClient } from './apiClient';

const MOCK_CONVERSATIONS = [
    { id: 'conv-001', userId: 'usr-4821', lastMessage: "I still haven't received my order, this is ridiculous!", intent: 'Order Query', escalated: true, timestamp: '2026-03-05T17:45:00Z' },
    { id: 'conv-002', userId: 'usr-3310', lastMessage: 'Can I get a refund for item #9921?', intent: 'Refund Request', escalated: false, timestamp: '2026-03-05T17:30:00Z' },
    { id: 'conv-003', userId: 'usr-7745', lastMessage: 'Where is my package? It was supposed to arrive yesterday.', intent: 'Order Query', escalated: true, timestamp: '2026-03-05T17:10:00Z' },
    { id: 'conv-004', userId: 'usr-1192', lastMessage: 'Thanks, that resolved my issue!', intent: 'General Inquiry', escalated: false, timestamp: '2026-03-05T16:55:00Z' },
    { id: 'conv-005', userId: 'usr-5584', lastMessage: 'I want a full refund, the product was damaged.', intent: 'Refund Request', escalated: true, timestamp: '2026-03-05T16:40:00Z' },
    { id: 'conv-006', userId: 'usr-2203', lastMessage: 'What are your store hours?', intent: 'General Inquiry', escalated: false, timestamp: '2026-03-05T16:20:00Z' },
    { id: 'conv-007', userId: 'usr-8897', lastMessage: "My order shows delivered but I never got it.", intent: 'Order Query', escalated: false, timestamp: '2026-03-05T15:50:00Z' },
    { id: 'conv-008', userId: 'usr-6631', lastMessage: "This is the worst service I've ever had. I DEMAND a refund!", intent: 'Refund Request', escalated: true, timestamp: '2026-03-05T15:20:00Z' },
];

const MOCK_MESSAGES = {
    'conv-001': [
        { id: 'm1', role: 'user', text: 'Hi, I placed order #ORD-8821 three days ago.', timestamp: '2026-03-05T17:40:00Z' },
        { id: 'm2', role: 'bot', text: 'Hello! Let me look that up for you. Order #ORD-8821 was shipped on March 3rd and is currently in transit.', timestamp: '2026-03-05T17:40:30Z' },
        { id: 'm3', role: 'user', text: 'It says it would arrive by the 4th. That was yesterday!', timestamp: '2026-03-05T17:41:00Z' },
        { id: 'm4', role: 'bot', text: 'I apologise for the delay. There appears to be an unexpected hold at the regional depot. I can escalate this.', timestamp: '2026-03-05T17:41:45Z' },
        { id: 'm5', role: 'user', text: "I still haven't received my order, this is ridiculous!", timestamp: '2026-03-05T17:45:00Z' },
    ],
    'conv-002': [
        { id: 'm1', role: 'user', text: 'Hello, I would like to request a refund.', timestamp: '2026-03-05T17:25:00Z' },
        { id: 'm2', role: 'bot', text: 'Of course! Could you share the order number or item number?', timestamp: '2026-03-05T17:25:20Z' },
        { id: 'm3', role: 'user', text: "It's item #9921 from order #ORD-7700.", timestamp: '2026-03-05T17:26:00Z' },
        { id: 'm4', role: 'bot', text: "I've initiated the refund for item #9921. You should see it in 3–5 business days.", timestamp: '2026-03-05T17:26:50Z' },
        { id: 'm5', role: 'user', text: 'Can I get a refund for item #9921?', timestamp: '2026-03-05T17:30:00Z' },
    ],
    'conv-003': [
        { id: 'm1', role: 'user', text: 'Hello! Where is my package?', timestamp: '2026-03-05T17:05:00Z' },
        { id: 'm2', role: 'bot', text: "Hi! Please share your order ID and I'll check right away.", timestamp: '2026-03-05T17:05:20Z' },
        { id: 'm3', role: 'user', text: 'Order #ORD-5512.', timestamp: '2026-03-05T17:06:00Z' },
        { id: 'm4', role: 'bot', text: "Order #ORD-5512 is showing a delay. I've flagged this for urgent review.", timestamp: '2026-03-05T17:06:40Z' },
        { id: 'm5', role: 'user', text: 'Where is my package? It was supposed to arrive yesterday.', timestamp: '2026-03-05T17:10:00Z' },
    ],
    'conv-004': [
        { id: 'm1', role: 'user', text: 'Hi, how do I update my shipping address?', timestamp: '2026-03-05T16:50:00Z' },
        { id: 'm2', role: 'bot', text: 'Sure! Go to Account Settings → Addresses, and click Edit.', timestamp: '2026-03-05T16:50:25Z' },
        { id: 'm3', role: 'user', text: 'Got it, let me try.', timestamp: '2026-03-05T16:52:00Z' },
        { id: 'm5', role: 'user', text: 'Thanks, that resolved my issue!', timestamp: '2026-03-05T16:55:00Z' },
    ],
    'conv-005': [
        { id: 'm1', role: 'user', text: 'The product I received was completely damaged.', timestamp: '2026-03-05T16:35:00Z' },
        { id: 'm2', role: 'bot', text: "I'm very sorry! Could you share your order number and a photo of the damage?", timestamp: '2026-03-05T16:35:30Z' },
        { id: 'm3', role: 'user', text: 'Order #ORD-3389. I want my money back NOW.', timestamp: '2026-03-05T16:36:30Z' },
        { id: 'm4', role: 'bot', text: "I've escalated this case to a human agent who will contact you within 1 hour.", timestamp: '2026-03-05T16:37:00Z' },
        { id: 'm5', role: 'user', text: 'I want a full refund, the product was damaged.', timestamp: '2026-03-05T16:40:00Z' },
    ],
    'conv-006': [
        { id: 'm1', role: 'user', text: 'What are your store hours?', timestamp: '2026-03-05T16:20:00Z' },
        { id: 'm2', role: 'bot', text: 'Our customer support is available Mon–Fri, 9am–6pm IST. Warehouse ships Mon–Sat.', timestamp: '2026-03-05T16:20:15Z' },
    ],
    'conv-007': [
        { id: 'm1', role: 'user', text: "Hi, my order shows delivered but I didn't get anything.", timestamp: '2026-03-05T15:45:00Z' },
        { id: 'm2', role: 'bot', text: "That's unusual! Let me check with our delivery partner. Which order number?", timestamp: '2026-03-05T15:45:20Z' },
        { id: 'm3', role: 'user', text: 'Order #ORD-2278.', timestamp: '2026-03-05T15:46:00Z' },
        { id: 'm4', role: 'bot', text: "I'm raising a missing parcel investigation with the courier. You'll get an email update within 24 hours.", timestamp: '2026-03-05T15:46:50Z' },
        { id: 'm5', role: 'user', text: "My order shows delivered but I never got it.", timestamp: '2026-03-05T15:50:00Z' },
    ],
    'conv-008': [
        { id: 'm1', role: 'user', text: 'I have been waiting for 2 weeks and nothing!', timestamp: '2026-03-05T15:10:00Z' },
        { id: 'm2', role: 'bot', text: 'I sincerely apologise. Can I have your order number to investigate?', timestamp: '2026-03-05T15:10:15Z' },
        { id: 'm3', role: 'user', text: 'Order #ORD-1101. This is unacceptable!', timestamp: '2026-03-05T15:11:00Z' },
        { id: 'm4', role: 'bot', text: "I've escalated this to our senior support team. A manager will call you within 30 minutes.", timestamp: '2026-03-05T15:11:30Z' },
        { id: 'm5', role: 'user', text: "This is the worst service I've ever had. I DEMAND a refund!", timestamp: '2026-03-05T15:20:00Z' },
    ],
};

/**
 * fetchConversations()
 * GET /support/conversations
 * Returns the list of support conversations. Falls back to mock data when the
 * endpoint is not yet live (Vite SPA fallback guard: Array.isArray check).
 *
 * @returns {Promise<Array>} list of conversation objects
 */
export async function fetchConversations() {
    try {
        const { data } = await apiClient.get('/support/conversations');
        if (Array.isArray(data)) return data;
    } catch {
        // fall through to mock
    }
    return MOCK_CONVERSATIONS;
}

/**
 * fetchMessages(conversationId)
 * GET /support/messages/:conversationId
 * Returns the message history for a single conversation. Falls back to mock.
 *
 * @param {string} conversationId
 * @returns {Promise<Array>} list of message objects
 */
export async function fetchMessages(conversationId) {
    try {
        const { data } = await apiClient.get(`/support/messages/${conversationId}`);
        if (Array.isArray(data)) return data;
    } catch {
        // fall through to mock
    }
    return MOCK_MESSAGES[conversationId] ?? [];
}
