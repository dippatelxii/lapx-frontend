/**
 * One user-friendly message for any API / JavaScript error.
 * Backend errors arrive as { status, message, fieldErrors } (ApiError in lapx-backend).
 */
const UNREACHABLE = "Can't reach the LapX server. Check that the backend is running and try again.";

export function getErrorMessage(error) {
  if (!error) return '';
  const res = error.response;
  // 502-504: the dev proxy / a gateway answered, but the backend behind it is down
  if (res && res.status >= 502 && res.status <= 504) return UNREACHABLE;
  if (res) {
    const msg = res.data?.message;
    if (msg) return msg;
    if (res.status === 401) return 'Please log in to continue.';
    if (res.status === 403) return 'You are not allowed to do this.';
    if (res.status === 404) return 'Not found.';
    if (res.status >= 500) return 'Something went wrong on our side. Please try again.';
    return `Request failed (${res.status}).`;
  }
  // Request sent but no answer: backend down, CORS, no internet
  if (error.request || error.code === 'ERR_NETWORK') {
    return UNREACHABLE;
  }
  return error.message ?? String(error);
}

/** Per-field messages from a 400 "Validation failed" response, e.g. { email: 'must be a well-formed email address' }. */
export function getFieldErrors(error) {
  return error?.response?.data?.fieldErrors ?? null;
}
