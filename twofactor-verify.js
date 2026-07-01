// public/js/twofactor-verify.js

const form = document.getElementById("verify-form");
const messageEl = document.getElementById("message");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitBtn.disabled = true;
  messageEl.className = "message";

  const code = document.getElementById("code").value.trim();

  try {
    await apiRequest("/2fa/login-verify", { method: "POST", body: { code } });
    window.location.href = "/dashboard.html";
  } catch (err) {
    showMessage(messageEl, err.message, "error");
  } finally {
    submitBtn.disabled = false;
  }
});
