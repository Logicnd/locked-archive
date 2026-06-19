console.log("%c[Hint] Not everything is hidden in the UI...", "color: red");
console.log("%c[Hint] Inspect deeper. Network traffic tells stories.", "color: orange");

async function fetchKey() {
    const res = await fetch("https://api.npoint.io/abcd1234efgh5678");
    const data = await res.json();

    return data.password;
}

async function checkPassword() {
    const input = document.getElementById("passwordInput").value;
    const status = document.getElementById("status");

    try {
        const realPassword = await fetchKey();

        if (input === realPassword) {
            status.innerText = "✅ Access Granted";
            status.style.color = "lime";
        } else {
            status.innerText = "❌ Access Denied";
            status.style.color = "red";
        }
    } catch (e) {
        status.innerText = "⚠️ Network error";
        status.style.color = "yellow";
    }
}