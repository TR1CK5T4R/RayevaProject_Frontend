import { apiClient } from './apiClient';

const MOCK_LOGS = [
    { id: 'log-001', module: 'Category Generator', prompt: { system: 'You are a product categorisation AI. Respond only with valid JSON.', user: 'Classify: "Bamboo Cutlery Set – Eco-friendly, reusable bamboo spoon, fork and knife set. Pack of 4."' }, response: { primaryCategory: 'Kitchen & Dining', subCategory: 'Cutlery', sustainabilityTags: ['Bamboo', 'Reusable', 'Eco-friendly', 'Plastic-free'], seoTags: ['bamboo cutlery', 'eco cutlery set', 'reusable utensils', 'sustainable kitchen', 'plastic-free dining'], confidence: 0.97 }, status: 'success', latencyMs: 812, timestamp: '2026-03-05T17:55:00Z' },
    { id: 'log-002', module: 'Proposal Generator', prompt: { system: 'Generate a B2B sustainable procurement proposal. Return valid JSON.', user: 'Client: Restaurant chain. Budget: $12000. Priority: Sustainable packaging.' }, response: { productMix: [{ name: 'Compostable food containers', qty: 2000, unitPrice: 1.8, total: 3600 }, { name: 'Paper straws (bulk)', qty: 10000, unitPrice: 0.08, total: 800 }], estimatedTotalCost: 9500, impactSummary: { title: 'Environmental impact', text: 'Estimated reduction of 1.2 tonnes of single-use plastic waste per month.' } }, status: 'success', latencyMs: 2341, timestamp: '2026-03-05T17:48:00Z' },
    { id: 'log-003', module: 'Support Bot', prompt: { system: 'You are a helpful customer support agent for Rayeva.', user: "User message: \"I still haven't received my order #ORD-8821.\"" }, response: { intent: 'Order Query', reply: "I've flagged order #ORD-8821 as urgent. You should receive an update within 2 hours.", escalate: false, confidence: 0.91 }, status: 'success', latencyMs: 654, timestamp: '2026-03-05T17:41:00Z' },
    { id: 'log-004', module: 'Category Generator', prompt: { system: 'You are a product categorisation AI. Respond only with valid JSON.', user: 'Classify: "Organic Sunscreen SPF 50 – reef-safe, zinc oxide, 100ml tube."' }, response: null, error: 'LLM provider timeout after 30s. Request ID: req_9921x.', status: 'error', latencyMs: 30012, timestamp: '2026-03-05T17:35:00Z' },
    { id: 'log-005', module: 'Proposal Generator', prompt: { system: 'Generate a B2B sustainable procurement proposal. Return valid JSON.', user: 'Client: Hotel group. Budget: $50000. Priority: Energy efficiency and water saving.' }, response: { productMix: [{ name: 'LED lighting kits', qty: 300, unitPrice: 45, total: 13500 }, { name: 'Smart thermostats', qty: 80, unitPrice: 120, total: 9600 }], estimatedTotalCost: 39200, impactSummary: { title: 'Energy savings', text: 'Projected 38% reduction in electricity consumption annually.' } }, status: 'success', latencyMs: 1987, timestamp: '2026-03-05T17:22:00Z' },
    { id: 'log-006', module: 'Support Bot', prompt: { system: 'You are a helpful customer support agent for Rayeva.', user: 'User message: "I want a full refund! The product was damaged."' }, response: { intent: 'Refund Request', reply: "I've initiated a full refund and escalated to our quality team. You'll receive it in 3–5 business days.", escalate: true, confidence: 0.96 }, status: 'success', latencyMs: 711, timestamp: '2026-03-05T17:10:00Z' },
    { id: 'log-007', module: 'Support Bot', prompt: { system: 'You are a helpful customer support agent for Rayeva.', user: 'User message: "Do you ship internationally?"' }, response: null, error: 'Invalid API key. Error code: 401.', status: 'error', latencyMs: 120, timestamp: '2026-03-05T16:58:00Z' },
    { id: 'log-008', module: 'Category Generator', prompt: { system: 'You are a product categorisation AI. Respond only with valid JSON.', user: 'Classify: "Recycled Steel Water Bottle 750ml – BPA free, double-wall insulated."' }, response: { primaryCategory: 'Sports & Outdoors', subCategory: 'Hydration', sustainabilityTags: ['Recycled steel', 'BPA-free', 'Insulated'], seoTags: ['recycled steel bottle', 'eco water bottle', 'BPA free bottle'], confidence: 0.99 }, status: 'success', latencyMs: 745, timestamp: '2026-03-05T16:45:00Z' },
    { id: 'log-009', module: 'Proposal Generator', prompt: { system: 'Generate a B2B sustainable procurement proposal. Return valid JSON.', user: 'Client: Corporate office. Budget: $8000. Priority: Sustainable office supplies.' }, response: { productMix: [{ name: 'Recycled paper reams', qty: 100, unitPrice: 6.5, total: 650 }, { name: 'Bamboo desk organisers', qty: 50, unitPrice: 22, total: 1100 }], estimatedTotalCost: 2700, impactSummary: { title: 'Office sustainability', text: 'Reduces paper waste by 40%.' } }, status: 'success', latencyMs: 1654, timestamp: '2026-03-05T16:30:00Z' },
    { id: 'log-010', module: 'Category Generator', prompt: { system: 'You are a product categorisation AI. Respond only with valid JSON.', user: 'Classify: "Natural Beeswax Wraps – reusable food wrap, set of 3, assorted sizes."' }, response: null, error: 'Rate limit exceeded. Please retry after 60 seconds. Error: 429 Too Many Requests.', status: 'error', latencyMs: 88, timestamp: '2026-03-05T16:15:00Z' },
    { id: 'log-011', module: 'Support Bot', prompt: { system: 'You are a helpful customer support agent for Rayeva.', user: 'User message: "How do I track my order?"' }, response: { intent: 'Order Query', reply: 'Log in and visit "My Orders" for a real-time tracking link.', escalate: false, confidence: 0.98 }, status: 'success', latencyMs: 530, timestamp: '2026-03-05T15:55:00Z' },
    { id: 'log-012', module: 'Proposal Generator', prompt: { system: 'Generate a B2B sustainable procurement proposal. Return valid JSON.', user: 'Client: School district. Budget: $25000. Priority: Sustainable cafeteria.' }, response: { productMix: [{ name: 'Compostable trays', qty: 5000, unitPrice: 0.65, total: 3250 }, { name: 'Stainless steel cutlery sets', qty: 1000, unitPrice: 3.8, total: 3800 }], estimatedTotalCost: 17650, impactSummary: { title: 'School cafeteria impact', text: 'Eliminates ~60,000 single-use plastic items per school year.' } }, status: 'success', latencyMs: 2105, timestamp: '2026-03-05T15:30:00Z' },
];

// ── Client-side log filter (mirrors backend query params) ─────────────────────

function applyLogFilters(logs, { module: mod, status, from, to }) {
    return logs.filter((log) => {
        if (mod && mod !== 'all' && log.module !== mod) return false;
        if (status && status !== 'all' && log.status !== status) return false;
        if (from && new Date(log.timestamp) < new Date(from)) return false;
        if (to) {
            const toEnd = new Date(to);
            toEnd.setHours(23, 59, 59, 999);
            if (new Date(log.timestamp) > toEnd) return false;
        }
        return true;
    });
}

/**
 * fetchAILogs(filters?)
 * GET /ai/logs
 * Returns AI prompt/response log entries. Supports optional query params for
 * server-side filtering; falls back to mock data with client-side filtering.
 *
 * @param {{ module?: string, status?: string, from?: string, to?: string }} [filters={}]
 * @returns {Promise<Array>} list of log objects
 */
export async function fetchAILogs(filters = {}) {
    try {
        const params = {};
        if (filters.module && filters.module !== 'all') params.module = filters.module;
        if (filters.status && filters.status !== 'all') params.status = filters.status;
        if (filters.from) params.from = filters.from;
        if (filters.to) params.to = filters.to;

        const { data } = await apiClient.get('/ai/logs', { params });
        if (Array.isArray(data)) return data;
    } catch {
        // fall through to mock
    }
    return applyLogFilters(MOCK_LOGS, filters);
}

