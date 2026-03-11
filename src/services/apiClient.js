import axios from 'axios';

// ── ApiError ──────────────────────────────────────────────────────────────────
// A normalised error shape surfaced by the response interceptor.
// Consumers can check `error instanceof ApiError` or just read `error.message`.

export class ApiError extends Error {
  constructor({ message, status, requestId, originalError }) {
    super(message);
    this.name = 'ApiError';
    this.status = status ?? null;           // HTTP status code, or null for network errors
    this.requestId = requestId ?? null;     // echoed X-Request-ID for tracing
    this.originalError = originalError;     // raw Axios error, kept for debugging
  }
}

// ── Axios instance ────────────────────────────────────────────────────────────

const baseURL = import.meta.env.VITE_API_BASE_URL || '/';

export const apiClient = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// ── Request interceptor ───────────────────────────────────────────────────────
// Injects an auth token (if stored) and attaches a unique X-Request-ID header
// so each request can be correlated in server logs.

apiClient.interceptors.request.use(
  (config) => {
    // Auth token
    const token = localStorage.getItem('rayeva_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    // Unique request ID for tracing
    const requestId =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    config.headers['X-Request-ID'] = requestId;
    // Store on config so the response interceptor can echo it
    config._requestId = requestId;

    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor ──────────────────────────────────────────────────────
// Pass through successful responses unchanged.
// On error: normalise into ApiError with a consistent message + metadata.

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestId = error.config?._requestId ?? null;
    const status = error.response?.status ?? null;

    // Prefer a message from the response body, fall back to Axios message
    const serverMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      null;

    let message;
    if (serverMessage) {
      message = serverMessage;
    } else if (!error.response) {
      // Network error / timeout / CORS
      message = error.code === 'ECONNABORTED'
        ? 'Request timed out. Please try again.'
        : 'Network error. Check your connection and try again.';
    } else {
      // Map common HTTP statuses to friendly messages
      const STATUS_MESSAGES = {
        400: 'Bad request. Please check your input.',
        401: 'Unauthorised. Please log in again.',
        403: 'You do not have permission to perform this action.',
        404: 'The requested resource was not found.',
        422: 'Validation failed. Please check your input.',
        429: 'Too many requests. Please wait and try again.',
        500: 'Server error. Please try again later.',
        502: 'Server is temporarily unavailable.',
        503: 'Service unavailable. Please try again later.',
      };
      message = STATUS_MESSAGES[status] ?? `Request failed with status ${status}.`;
    }

    return Promise.reject(new ApiError({ message, status, requestId, originalError: error }));
  }
);

