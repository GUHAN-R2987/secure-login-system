// public/js/forgot-password.js

const form = document.getElementById("forgot-form");
const messageEl = document.getElementById("message");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitBtn.disabled = true;
  messageEl.className = "message";

  const email = document.getElementById("email").value.trim();

  try {
    const data = await apiRequest("/password-reset/request", { method: "POST", body: { email } });
    showMessage(messageEl, data.message, "success");
    form.reset();
  } catch (err) {
    // Even errors here should stay generic per backend design, but show
    // whatever the server returned (rate limit message, etc.).
    showMessage(messageEl, err.message, "error");
  } finally {
    submitBtn.disabled = false;
  }
});
