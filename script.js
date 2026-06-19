console.log("%c[SYS] Initialization sequence started...", "color: #333");
console.log("%c[WARN] Unauthorized access attempts are logged", "color: #444");
console.log("%c[HINT] Not everything is hidden in the UI...", "color: darkred");
console.log("%c[HINT] Inspect deeper. Network traffic tells stories.", "color: darkorange");

let attemptCount = 0;
let lastAttemptTime = null;

async function getPassword() {
  const res = await fetch("/functions/v1/auth-status");
  const data = await res.json();
  return data.key;
}

async function check() {
  const input = document.getElementById("pass").value;
  const status = document.getElementById("status");

  attemptCount++;
  lastAttemptTime = new Date().toISOString();

  if (attemptCount > 3) {
    await fetch("/functions/v1/threat-flag", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        attempts: attemptCount,
        timestamp: lastAttemptTime,
        node: "0x7F3A"
      })
    });
  }

  try {
    const real = await getPassword();

    if (input === real) {
      status.textContent = "ACCESS GRANTED";
      status.className = "status-granted";

      await fetch("/functions/v1/access-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "GRANTED",
          node: "0x7F3A",
          protocol: "ALPHA-7"
        })
      });
    } else {
      status.textContent = "ACCESS DENIED";
      status.className = "status-denied";

      await fetch("/functions/v1/access-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "DENIED",
          attempts: attemptCount,
          node: "0x7F3A"
        })
      });

      if (attemptCount >= 5) {
        await fetch("/functions/v1/quarantine-initiate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: "BRUTE_FORCE_DETECTED" })
        });
      }
    }
  } catch (e) {
    status.textContent = "SYSTEM ERROR";
    status.className = "status-denied";

    await fetch("/functions/v1/system-error", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: e.message })
    });
  }
}

document.addEventListener("keydown", async (e) => {
  if (e.key === "Enter") {
    await check();
  }
});
