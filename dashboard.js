// public/js/dashboard.js
//
// All user-supplied values are inserted via `textContent`, never
// `innerHTML`, to prevent DOM-based XSS.

const welcomeText = document.getElementById("welcome-text");
const messageEl = document.getElementById("message");
const twofaBadge = document.getElementById("twofa-badge");
const toggleBtn = document.getElementById("toggle-2fa-btn");
const setupSection = document.getElementById("twofa-setup-section");
const backupSection = document.getElementById("backup-codes-section");
const logoutBtn = document.getElementById("logout-btn");
const confirmSetupBtn = document.getElementById("confirm-setup-btn");

let twoFactorEnabled = false;

async function loadProfile() {
  try {
    const { user } = await apiRequest("/me");
    welcomeText.textContent = `Logged in as ${user.username} (${user.email})`;
    twoFactorEnabled = user.twoFactorEnabled;
    renderTwoFaState();
  } catch (err) {
    // Not authenticated (or session expired) — bounce to login.
    window.location.href = "/login.html";
  }
}

function renderTwoFaState() {
  if (twoFactorEnabled) {
    twofaBadge.textContent = "Enabled";
    twofaBadge.classList.add("on");
    toggleBtn.textContent = "Disable Two-Factor Authentication";
  } else {
    twofaBadge.textContent = "Disabled";
    twofaBadge.classList.remove("on");
    toggleBtn.textContent = "Enable Two-Factor Authentication";
  }
}

toggleBtn.addEventListener("click", async () => {
  messageEl.className = "message";
  try {
    if (twoFactorEnabled) {
      await apiRequest("/2fa/disable", { method: "POST" });
      twoFactorEnabled = false;
      setupSection.style.display = "none";
      backupSection.style.display = "none";
      renderTwoFaState();
      showMessage(messageEl, "Two-factor authentication disabled.", "success");
    } else {
      const data = await apiRequest("/2fa/setup", { method: "POST" });
      document.getElementById("qr-image").src = data.qrCodeDataUrl; // data: URL, not user-controlled markup
      document.getElementById("manual-key").textContent = data.manualEntryKey;
      setupSection.style.display = "block";
    }
  } catch (err) {
    showMessage(messageEl, err.message, "error");
  }
});

confirmSetupBtn.addEventListener("click", async () => {
  messageEl.className = "message";
  const token = document.getElementById("setup-code").value.trim();
  try {
    const data = await apiRequest("/2fa/verify-setup", { method: "POST", body: { token } });
    twoFactorEnabled = true;
    renderTwoFaState();
    setupSection.style.display = "none";

    const list = document.getElementById("backup-codes-list");
    list.textContent = ""; // clear
    data.backupCodes.forEach((code) => {
      const line = document.createElement("div");
      line.textContent = code;
      list.appendChild(line);
    });
    backupSection.style.display = "block";
    showMessage(messageEl, "Two-factor authentication enabled.", "success");
  } catch (err) {
    showMessage(messageEl, err.message, "error");
  }
});

logoutBtn.addEventListener("click", async () => {
  try {
    await apiRequest("/logout", { method: "POST" });
  } finally {
    window.location.href = "/login.html";
  }
});

loadProfile();
