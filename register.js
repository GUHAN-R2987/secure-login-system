// public/js/register.js

const form = document.getElementById("register-form");
const messageEl = document.getElementById("message");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitBtn.disabled = true;
  messageEl.className = "message";

  const email = document.getElementById("email").value.trim();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  try {
    const data = await apiRequest("/register", {
      method: "POST",
      body: { email, username, password },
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
