export function getErrorMessage(error, fallback = 'Request failed. Please try again.') {
  if (!error) return fallback;

  const maybeAxiosMessage =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message;

  if (typeof maybeAxiosMessage === 'string' && maybeAxiosMessage.trim().length > 0) {
    return maybeAxiosMessage;
  }

  return fallback;
}

