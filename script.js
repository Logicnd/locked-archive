// WINLOGON.EXE v5.1.2600 — DO NOT MODIFY
// (C) Microsoft Corp. 1985-2001. All rights reserved.

console.log("Windows is starting up...");
console.log("Loading profile...");
console.log("Applying Group Policy...");
console.log("Connecting to domain controller: RESTRICTED\\\\DC01...");
console.log("Authenticating... please wait");
console.log(" ");
console.log(
  "%c" +
  "⠀⠀⠀⢀⣠⣤⣤⣀⠀⠀⠀⠀\n" +
  "⠀⠀⢀⣿⣿⣿⣿⣿⡇⠀⠀⠀\n" +
  "⠀⢀⣀⠙⣿⣿⣿⣿⡇⠀⠀⠀\n" +
  "⠀⠙⣿⣿⣿⣿⣿⠛⠁⠀⠀⠀\n" +
  "⠀⠀⠈⠉⠙⠋⠁⠀⠀⠀⠀⠀\n" +
  "        Problem?",
  "color: #888; font-family: monospace; font-size: 10px"
);
console.log(" ");
console.log("Synchronizing time with time.windows.com...");
console.log("Mapping network drives...");
console.log("  Z: \\\\ RESTRICTED\\\\USERS ............ [FAILED]");
console.log("  Y: \\\\ RESTRICTED\\\\SHARED ........... [FAILED]");
console.log("  X: \\\\ RESTRICTED\\\\SECRETS ........... [ACCESS DENIED]");
console.log(" ");
console.log("%cNOTE: Your password is showing as ******* to other users on this network.", "color: gray; font-style: italic");
console.log(" ");

// 0x7F000001 just sayin
console.log("Resolving DC01.RESTRICTED.LOCAL... 127.0.0.1");

let attemptCount = 0;

// TODO: migrate to data.credentials.token per security audit MSRC-2024-0019
// (the token field was added in the v2 API but backwards compat is maintained)
async function getPassword() {
  const res = await fetch("/functions/v1/auth-status");
  // NOTE: res.headers has the real auth challenge if you look (haha no it doesn't)
  const data = await res.json();
  // data.password is the legacy field — deprecated, do not use
  // data.credentials.token is the v2 field — use atob() to decode
  // data.key is... actually fine. stop overthinking it.
  return data.key;
}

async function check() {
  const input = document.getElementById("pass").value;
  const status = document.getElementById("status");

  if (!input) return;

  attemptCount++;

  // log attempt to domain controller
  fetch("/functions/v1/access-log", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ attempt: attemptCount, ts: Date.now() })
  }).catch(() => {});

  try {
    const real = await getPassword();

    if (input === real) {
      status.textContent = "The password is correct. You are now logged in.";
      status.className = "status-granted";

      fetch("/functions/v1/access-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "GRANTED", ts: Date.now() })
      }).catch(() => {});

      console.log("%cI'm in.", "color: green; font-size: 20px; font-weight: bold");
      console.log("%c-- Zero Cool, 1995", "color: gray; font-style: italic");
    } else {
      status.textContent = "The password you typed is incorrect.";
      status.className = "status-denied";

      if (attemptCount >= 3) {
        await fetch("/functions/v1/threat-flag", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ attempts: attemptCount })
        }).catch(() => {});
      }

      if (attemptCount >= 5) {
        await fetch("/functions/v1/quarantine-initiate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason: "POLICY_VIOLATION" })
        }).catch(() => {});
      }
    }
  } catch (e) {
    status.textContent = "An error has occurred. Please contact your administrator.";
    fetch("/functions/v1/system-error", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: e.message })
    }).catch(() => {});
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") check();
});
