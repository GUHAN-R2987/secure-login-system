// public/js/reset-password.js

const form = document.getElementById("reset-form");
const messageEl = document.getElementById("message");
const submitBtn = document.getElementById("submit-btn");

// Token comes from the emailed link's query string — read it, never log it.
const params = new URLSearchParams(window.location.search);
const token = params.get("token");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!token) {
    showMessage(messageEl, "Missing or invalid reset link.", "error");
    return;
  }

  submitBtn.disabled = true;
  messageEl.className = "message";

  const newPassword = document.getElementById("newPassword").value;

  try {
    const data = await apiRequest("/password-reset/confirm", {
      method: "POST",
      body: { token, newPassword },
    });
    showMessage(messageEl, `${data.message} Redirecting to login…`, "success");
    setTimeout(() => {
      window.location.href = "/login.html";
    }, 1500);
  } catch (err) {
    const detailMsgs = err.details ? Object.values(err.details).flat().join(" ") : "";
    showMessage(messageEl, detailMsgs || err.message, "error");
  } finally {
    submitBtn.disabled = false;
  }
});
