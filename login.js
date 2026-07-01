// public/js/login.js

const form = document.getElementById("login-form");
const messageEl = document.getElementById("message");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitBtn.disabled = true;
  messageEl.className = "message";

  const identifier = document.getElementById("identifier").value.trim();
  const password = document.getElementById("password").value;

  try {
    const data = await apiRequest("/login", {
      method: "POST",
      body: { identifier, password },
    });

    if (data.twoFactorRequired) {
      window.location.href = "/2fa-verify.html";
      return;
    }

    window.location.href = "/dashboard.html";
  } catch (err) {
    showMessage(messageEl, err.message, "error");
  } finally {
    submitBtn.disabled = false;
  }
});
