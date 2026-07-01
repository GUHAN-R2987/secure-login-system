// public/js/api.js
//
// Shared fetch wrapper: always sends credentials (cookies), always attaches
// the CSRF token header on state-changing requests, and fetches a fresh
// CSRF token on load. Using `textContent` everywhere (never `innerHTML`)
// throughout this file and its callers is a deliberate XSS mitigation.

let csrfToken = null;

async function fetchCsrfToken() {
  const res = await fetch("/api/csrf-token", { credentials: "include" });
  const data = await res.json();
  csrfToken = data.csrfToken;
  return csrfToken;
}

async function apiRequest(path, { method = "GET", body } = {}) {
  if (!csrfToken && method !== "GET") {
    await fetchCsrfToken();
  }

  const headers = { "Content-Type": "application/json" };
  if (method !== "GET") headers["X-CSRF-Token"] = csrfToken;

  const res = await fetch(`/api${path}`, {
    method,
    headers,
    credentials: "include", // send the httpOnly session cookie
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || "Request failed.");
    error.details = data.details;
    error.status = res.status;
    throw error;
  }
  return data;
}

function showMessage(el, text, type = "error") {
  el.textContent = text; // textContent, NOT innerHTML — prevents DOM XSS
  el.className = `message ${type}`;
}

// Warm the CSRF token as soon as any page loads.
fetchCsrfToken().catch(() => {
  /* non-fatal — will retry on first mutating request */
});
