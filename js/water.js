// water.js — now connected to the real Flask backend.

const waterGoal = 2500;

const waterList = document.getElementById("waterList");
const emptyState = document.getElementById("emptyState");
const waterTotalEl = document.getElementById("waterTotal");
const progressFill = document.getElementById("progressFill");

document.getElementById("waterGoal").textContent = waterGoal;

document.querySelectorAll(".quick-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
        addWater(parseInt(btn.dataset.amount, 10));
    });
});

document.getElementById("customForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const input = document.getElementById("customAmount");
    const amount = parseInt(input.value, 10);
    if (!amount || amount <= 0) return;
    addWater(amount);
    input.value = "";
});

document.getElementById("resetBtn").addEventListener("click", async function () {
    await fetch("/api/water/reset", { method: "POST" });
    loadWater();
});

async function addWater(amount) {
    await fetch("/api/water", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount_ml: amount }),
    });
    loadWater();
}

async function loadWater() {
    const response = await fetch("/api/water");
    if (response.status === 401) {
        window.location.href = "login.html";
        return;
    }
    const data = await response.json();
    render(data.logs || [], data.total_ml || 0);
}

function render(logs, total) {
    waterList.innerHTML = "";

    if (logs.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
        logs.forEach(function (log) {
            const time = new Date(log.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
            const li = document.createElement("li");
            li.className = "water-item";
            li.innerHTML = `<span>${time}</span><span>+${log.amount_ml} ml</span>`;
            waterList.appendChild(li);
        });
    }

    waterTotalEl.textContent = total;
    const percent = Math.min((total / waterGoal) * 100, 100);
    progressFill.style.width = percent + "%";
}

loadWater();
